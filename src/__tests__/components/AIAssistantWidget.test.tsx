import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AIAssistantWidget from '@/components/assistant/AIAssistantWidget';
import { AUTH_TOKEN_EVENT } from '@/lib/auth';
import * as authModule from '@/lib/auth';
import * as assistantApiModule from '@/lib/assistantApi';
import * as storageModule from '@/lib/storage';
describe('AIAssistantWidget — Ticket #196', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.sessionStorage.clear();
    window.localStorage.clear();
    vi.spyOn(authModule, 'getAuthToken').mockReturnValue('mock-user-token');
    vi.spyOn(assistantApiModule, 'fetchAssistantHistory').mockResolvedValue({
      conversation_id: null,
      messages: [],
    });
    // Mock scrollIntoView
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it('does not render FAB on public / unauthenticated routes', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    expect(screen.queryByTestId('ai-assistant-fab')).not.toBeInTheDocument();
  });

  it('does not render on the administrator panel', () => {
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    expect(screen.queryByTestId('ai-assistant-fab')).not.toBeInTheDocument();
  });

  it('does not render on nested administrator pages', () => {
    render(
      <MemoryRouter initialEntries={['/admin/events/e1']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    expect(screen.queryByTestId('ai-assistant-fab')).not.toBeInTheDocument();
  });

  it('does not render on administrator verification', () => {
    render(
      <MemoryRouter initialEntries={['/admin-verify']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    expect(screen.queryByTestId('ai-assistant-fab')).not.toBeInTheDocument();
  });

  it('does not render for an administrator session on other screens', () => {
    vi.spyOn(storageModule, 'getCurrentUser').mockReturnValue({
      id: 'admin-1',
      name: 'Admin',
      email: 'admin@x.com',
      role: 'administrator',
    } as storageModule.User);

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    expect(screen.queryByTestId('ai-assistant-fab')).not.toBeInTheDocument();
  });

  it('renders FAB on authenticated routes when user has a token', () => {
    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    const fab = screen.getByTestId('ai-assistant-fab');
    expect(fab).toBeInTheDocument();
    expect(fab).toHaveAttribute('aria-label', 'Open AI Assistant');
  });

  it('opens and closes the chat drawer smoothly via FAB and close button', async () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    const fab = screen.getByTestId('ai-assistant-fab');
    fireEvent.click(fab);

    // Chat drawer appears
    const drawer = await screen.findByTestId('ai-assistant-drawer');
    expect(drawer).toBeInTheDocument();
    expect(screen.getByText('E-VENT Assistant')).toBeInTheDocument();
    expect(screen.getByText('Ready to help')).toBeInTheDocument();

    // Close button
    const closeBtn = screen.getByLabelText('Close');
    fireEvent.click(closeBtn);

    // Drawer closes, FAB is visible again
    await waitFor(() => {
      expect(screen.queryByTestId('ai-assistant-drawer')).not.toBeInTheDocument();
    });
    expect(screen.getByTestId('ai-assistant-fab')).toBeInTheDocument();
  });

  it('sends a message, transmits full conversation turn history with JWT, and renders markdown response', async () => {
    const sendChatSpy = vi.spyOn(assistantApiModule, 'sendAssistantChat').mockResolvedValue({
      reply: 'E-VENT is an event management platform. You can:\n- Discover **local concerts**\n- Create events with [Event Creator](/create)',
    });

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    // Open chat
    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');

    const input = screen.getByTestId('ai-chat-input');
    const sendBtn = screen.getByTestId('ai-chat-send');

    // Type prompt (as in verification steps)
    fireEvent.change(input, {
      target: { value: 'What is E-VENT and what can you help me with?' },
    });
    expect(input).toHaveValue('What is E-VENT and what can you help me with?');

    fireEvent.click(sendBtn);

    // Immediately shows user message
    expect(screen.getByText('What is E-VENT and what can you help me with?')).toBeInTheDocument();

    // API was called with the full history
    expect(sendChatSpy).toHaveBeenCalledWith([
      {
        role: 'user',
        content: 'What is E-VENT and what can you help me with?',
      },
    ]);

    // Assistant response renders with markdown
    await waitFor(() => {
      expect(screen.getByText(/E-VENT is an event management platform/i)).toBeInTheDocument();
    });
    expect(screen.getByText('local concerts')).toBeInTheDocument();
  });

  it('supports multi-turn dialogue with proper auto-scrolling context', async () => {
    let callCount = 0;
    const sendChatSpy = vi.spyOn(assistantApiModule, 'sendAssistantChat').mockImplementation(async (msgs) => {
      callCount++;
      if (callCount === 1) {
        return { reply: 'I can help you search for music events.' };
      }
      return { reply: 'Here are the upcoming jazz and rock shows in your city.' };
    });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');

    const input = screen.getByTestId('ai-chat-input');

    // Turn 1
    fireEvent.change(input, { target: { value: 'What can you do?' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(screen.getByText('I can help you search for music events.')).toBeInTheDocument();
    });

    // Turn 2
    fireEvent.change(input, { target: { value: 'Show me rock shows' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(screen.getByText(/upcoming jazz and rock shows/i)).toBeInTheDocument();
    });

    // Verify turn 2 sent both previous turns and the new turn
    expect(sendChatSpy).toHaveBeenLastCalledWith([
      { role: 'user', content: 'What can you do?' },
      { role: 'assistant', content: 'I can help you search for music events.' },
      { role: 'user', content: 'Show me rock shows' },
    ]);
  });

  it('displays user-friendly non-blocking retry banner on network drop or 503, and allows retry', async () => {
    const sendChatSpy = vi
      .spyOn(assistantApiModule, 'sendAssistantChat')
      .mockRejectedValueOnce(
        new assistantApiModule.AssistantApiError(
          'Service Unavailable (503): The AI assistant is currently overloaded. Please try again.',
          503,
          'SERVICE_UNAVAILABLE',
          true
        )
      )
      .mockResolvedValueOnce({
        reply: 'Recovered response after retry!',
      });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');

    const input = screen.getByTestId('ai-chat-input');
    fireEvent.change(input, { target: { value: 'Tell me about festivals' } });
    fireEvent.click(screen.getByTestId('ai-chat-send'));

    // Error banner appears
    const retryBtn = await screen.findByTestId('ai-retry-button');
    expect(retryBtn).toBeInTheDocument();
    expect(screen.getByText(/503/)).toBeInTheDocument();

    // Click retry
    fireEvent.click(retryBtn);

    // Succeeded on retry without a second copy of the failed question
    await waitFor(() => {
      expect(screen.getByText('Recovered response after retry!')).toBeInTheDocument();
    });
    expect(screen.getAllByText('Tell me about festivals')).toHaveLength(1);
    expect(screen.queryByTestId('ai-retry-button')).not.toBeInTheDocument();
    const retriedMessages = sendChatSpy.mock.calls[1][0];
    expect(retriedMessages.filter((message) => message.content === 'Tell me about festivals')).toHaveLength(1);
  });

  it('sends only the newest 20 messages after the conversation is longer than the limit', async () => {
    const sendChatSpy = vi.spyOn(assistantApiModule, 'sendAssistantChat').mockImplementation(async () => ({
      reply: 'Noted.',
    }));

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');

    for (let turn = 1; turn <= 11; turn += 1) {
      fireEvent.change(screen.getByTestId('ai-chat-input'), { target: { value: `Question ${turn}` } });
      fireEvent.click(screen.getByTestId('ai-chat-send'));
      await waitFor(() => expect(sendChatSpy).toHaveBeenCalledTimes(turn));
    }

    const eleventhRequest = sendChatSpy.mock.calls[10][0];
    expect(eleventhRequest).toHaveLength(20);
    expect(eleventhRequest[0]).toEqual({ role: 'assistant', content: 'Noted.' });
    expect(eleventhRequest[19]).toEqual({ role: 'user', content: 'Question 11' });
    expect(eleventhRequest.some((message) => message.content === 'Question 1')).toBe(false);
  });

  it('renders rich event cards when assistant response includes events', async () => {
    vi.spyOn(assistantApiModule, 'sendAssistantChat').mockResolvedValue({
      reply: 'Here are events matching your request:',
      events: [
        {
          id: 'evt-101',
          title: 'Sunset Rooftop Session',
          category: 'Music',
          location_name: 'Sky Lounge, Berlin',
          cost: 20,
          max_capacity: 80,
          start_datetime: '2026-11-15T18:00:00Z',
        },
      ],
    });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');

    const input = screen.getByTestId('ai-chat-input');
    fireEvent.change(input, { target: { value: 'Find rooftop events' } });
    fireEvent.click(screen.getByTestId('ai-chat-send'));

    // Event card rendered
    const card = await screen.findByTestId('assistant-event-card-evt-101');
    expect(card).toBeInTheDocument();
    expect(screen.getByText('Sunset Rooftop Session')).toBeInTheDocument();
    expect(screen.getByText('Sky Lounge, Berlin')).toBeInTheDocument();
    expect(screen.getByText('$20')).toBeInTheDocument();
    expect(screen.getByText('80 spots')).toBeInTheDocument();
  });

  it('opens the event page when the assistant returns a single event', async () => {
    vi.spyOn(assistantApiModule, 'sendAssistantChat').mockResolvedValue({
      reply: 'I created this event for you.',
      event: {
        id: 'evt-go',
        title: 'Jazz Night',
        category: 'Music',
      },
    });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <Routes>
          <Route path="/home" element={<div>Home screen</div>} />
          <Route path="/event/:id" element={<div data-testid="opened-event">Jazz Night page</div>} />
        </Routes>
        <AIAssistantWidget />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');
    fireEvent.change(screen.getByTestId('ai-chat-input'), { target: { value: 'Create a jazz night' } });
    fireEvent.click(screen.getByTestId('ai-chat-send'));

    expect(await screen.findByTestId('opened-event')).toBeInTheDocument();
  });

  it('renders rich draft event card with Open in Event Creator action', async () => {
    vi.spyOn(assistantApiModule, 'sendAssistantChat').mockResolvedValue({
      reply: "I've drafted the meetup for you:",
      draft: {
        title: 'Open Source Community Night',
        category: 'Technology',
        location_name: 'Coworking Space Mitte',
        cost: 0,
        max_capacity: 50,
        start_datetime: '2026-12-01T18:30:00Z',
        description: 'Casual networking and lightning talks.',
      },
      validation_issues: ['Please confirm venue booking with host'],
    });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');

    const input = screen.getByTestId('ai-chat-input');
    fireEvent.change(input, { target: { value: 'Draft a tech meetup' } });
    fireEvent.click(screen.getByTestId('ai-chat-send'));

    // Draft card rendered
    const draftCard = await screen.findByTestId('assistant-draft-card');
    expect(draftCard).toBeInTheDocument();
    expect(screen.getByText('Open Source Community Night')).toBeInTheDocument();
    expect(screen.getByText('Please confirm venue booking with host')).toBeInTheDocument();

    const creatorBtn = screen.getByTestId('use-draft-in-creator-btn');
    expect(creatorBtn).toBeInTheDocument();

    fireEvent.click(creatorBtn);
    // Verifies draft is stored in sessionStorage for CreateEventPage
    expect(window.sessionStorage.getItem('event_assistant_draft_prefill')).toContain(
      'Open Source Community Night'
    );
  });

  it('does not cap asks at five per day', async () => {
    const sendChatSpy = vi.spyOn(assistantApiModule, 'sendAssistantChat').mockResolvedValue({
      reply: 'Another answer.',
    });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    await screen.findByTestId('ai-assistant-drawer');
    expect(screen.getByText('Ready to help')).toBeInTheDocument();
    expect(screen.queryByText(/asks left today/i)).not.toBeInTheDocument();

    for (let i = 0; i < 6; i++) {
      fireEvent.change(screen.getByTestId('ai-chat-input'), { target: { value: `Ask ${i + 1}` } });
      fireEvent.click(screen.getByTestId('ai-chat-send'));
      await waitFor(() => expect(sendChatSpy).toHaveBeenCalledTimes(i + 1));
    }
  });

  it('shows a skeleton, then restores the saved conversation', async () => {
    let resolveHistory: (value: assistantApiModule.AssistantHistoryResponse) => void = () => {};
    vi.spyOn(assistantApiModule, 'fetchAssistantHistory').mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveHistory = resolve;
        })
    );

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByTestId('ai-assistant-fab'));

    expect(await screen.findByTestId('ai-history-skeleton')).toBeInTheDocument();
    resolveHistory({
      conversation_id: 'conversation-1',
      messages: [
        { id: 'm1', role: 'user', content: 'Saved question', created_at: '2026-11-15T10:00:00Z' },
        {
          id: 'm2',
          role: 'assistant',
          content: 'Here is the draft.',
          created_at: '2026-11-15T10:01:00Z',
          metadata: { type: 'draft_event_preview', draft: { title: 'Jazz Night' } },
        },
      ],
    });

    expect(await screen.findByText('Saved question')).toBeInTheDocument();
    expect(screen.getByText('Here is the draft.')).toBeInTheDocument();
    expect(screen.getByTestId('assistant-draft-card')).toBeInTheDocument();
    expect(screen.queryByTestId('ai-history-skeleton')).not.toBeInTheDocument();
    expect(screen.queryByText('Welcome to E-VENT AI')).not.toBeInTheDocument();
  });

  it('shows starter prompts when the user has no saved conversation', async () => {
    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByTestId('ai-assistant-fab'));

    expect(await screen.findByText('Welcome to E-VENT AI')).toBeInTheDocument();
    expect(screen.getByText('🔍 Search upcoming music events')).toBeInTheDocument();
    expect(screen.queryByTestId('ai-new-chat')).not.toBeInTheDocument();
  });

  it('starts a fresh session and clears the local thread', async () => {
    vi.spyOn(assistantApiModule, 'fetchAssistantHistory').mockResolvedValue({
      conversation_id: 'conversation-1',
      messages: [{ id: 'm1', role: 'user', content: 'Saved question' }],
    });
    const startChat = vi.spyOn(assistantApiModule, 'startAssistantConversation').mockResolvedValue({
      conversation_id: 'conversation-2',
    });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    expect(await screen.findByText('Saved question')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('ai-new-chat'));

    expect(await screen.findByText('Welcome to E-VENT AI')).toBeInTheDocument();
    expect(screen.queryByText('Saved question')).not.toBeInTheDocument();
    expect(startChat).toHaveBeenCalledTimes(1);
  });

  it('keeps the current thread when a new chat cannot be started', async () => {
    vi.spyOn(assistantApiModule, 'fetchAssistantHistory').mockResolvedValue({
      conversation_id: 'conversation-1',
      messages: [{ id: 'm1', role: 'user', content: 'Saved question' }],
    });
    vi.spyOn(assistantApiModule, 'startAssistantConversation').mockRejectedValue(
      new assistantApiModule.AssistantApiError('Could not start a new chat.', 503, 'SERVICE_UNAVAILABLE', true)
    );

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    expect(await screen.findByText('Saved question')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('ai-new-chat'));

    expect(await screen.findByText('Could not start a new chat.')).toBeInTheDocument();
    expect(screen.getByText('Saved question')).toBeInTheDocument();
  });

  it('keeps another account conversation out of the drawer and the next request', async () => {
    const privateText = 'Private conversation belonging to Account A';
    const accountA = { id: 'account-a', role: 'participant' } as storageModule.User;
    const accountB = { id: 'account-b', role: 'participant' } as storageModule.User;
    vi.spyOn(storageModule, 'getCurrentUser').mockReturnValue(accountA);
    vi.spyOn(assistantApiModule, 'fetchAssistantHistory').mockRejectedValue(
      new assistantApiModule.AssistantApiError('Chat history is temporarily unavailable.', 503, 'SERVICE_UNAVAILABLE', true)
    );
    window.sessionStorage.setItem(
      'event_assistant_chat_history_v1:account-a',
      JSON.stringify([{ id: 'a1', role: 'user', content: privateText, timestamp: '10:00' }])
    );
    window.sessionStorage.setItem(
      'event_assistant_chat_history_v1',
      JSON.stringify([{ id: 'legacy', role: 'user', content: 'Legacy shared thread', timestamp: '09:00' }])
    );
    window.sessionStorage.setItem('event_assistant_draft_prefill', JSON.stringify({ title: 'Account A draft' }));

    render(
      <MemoryRouter initialEntries={['/home']}>
        <AIAssistantWidget />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTestId('ai-assistant-fab'));
    expect(await screen.findByText(privateText)).toBeInTheDocument();
    expect(screen.queryByText('Legacy shared thread')).not.toBeInTheDocument();

    vi.spyOn(storageModule, 'getCurrentUser').mockReturnValue(null);
    vi.spyOn(authModule, 'getAuthToken').mockReturnValue(null);
    act(() => {
      window.dispatchEvent(new Event(AUTH_TOKEN_EVENT));
    });

    await waitFor(() => {
      expect(window.sessionStorage.getItem('event_assistant_chat_history_v1')).toBeNull();
      expect(window.sessionStorage.getItem('event_assistant_draft_prefill')).toBeNull();
    });
    expect(window.sessionStorage.getItem('event_assistant_chat_history_v1:account-a')).toContain(privateText);

    vi.spyOn(storageModule, 'getCurrentUser').mockReturnValue(accountB);
    vi.spyOn(authModule, 'getAuthToken').mockReturnValue('account-b-token');
    const sendChatSpy = vi.spyOn(assistantApiModule, 'sendAssistantChat').mockResolvedValue({
      reply: 'Hello B',
    });
    act(() => {
      window.dispatchEvent(new Event(AUTH_TOKEN_EVENT));
    });

    fireEvent.click(await screen.findByTestId('ai-assistant-fab'));
    expect(await screen.findByText('Welcome to E-VENT AI')).toBeInTheDocument();
    expect(screen.queryByText(privateText)).not.toBeInTheDocument();

    fireEvent.change(screen.getByTestId('ai-chat-input'), { target: { value: 'Hello from Account B' } });
    fireEvent.click(screen.getByTestId('ai-chat-send'));

    await waitFor(() => expect(sendChatSpy).toHaveBeenCalledTimes(1));
    expect(sendChatSpy).toHaveBeenCalledWith([
      { role: 'user', content: 'Hello from Account B' },
    ]);
    expect(JSON.stringify(sendChatSpy.mock.calls[0][0])).not.toContain(privateText);
  });
});
