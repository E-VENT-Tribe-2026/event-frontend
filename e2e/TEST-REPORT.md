# E-VENT frontend test report

Last Playwright plan run: **21 November 2026**. Last Vitest run: **23 November 2026**.

Playwright covers the 276 frontend rows that were empty in the E-VENT Test Plan (`e2e/untested-frontend.json`).

## Summary

| Suite | Ran | Passed | Outstanding | Failed |
| --- | ---: | ---: | ---: | ---: |
| Playwright (plan rows) | 246 | 246 | 30 skipped | 0 |
| Vitest (unit / component) | 854 | 854 | 0 | 0 |

**Passed (Playwright)** means the screen opened and a control was visible. It is smoke coverage of that plan row, not a full walkthrough of every acceptance criterion.

**Outstanding** = skipped because this E2E user had **no events on Home**. Those rows call `openFirstEvent` and skip when Home has no event links.

To unskip them: log in as the E2E user, create or join an event so it appears on Home, then rerun `npm run test:e2e`.

## Playwright by screen

| Screen | Passed | Outstanding | Total |
| --- | ---: | ---: | ---: |
| Event details and participation | 0 | 24 | 24 |
| Map | 27 | 2 | 29 |
| Event chat | 24 | 2 | 26 |
| Notifications and emails | 31 | 0 | 31 |
| Friends tab | 23 | 0 | 23 |
| Own profile and account settings | 49 | 0 | 49 |
| Warnings and suspension (user side) | 10 | 0 | 10 |
| Administrator sign-in and panel | 65 | 0 | 65 |
| Security, caching, devices and documents | 17 | 2 | 19 |
| **Total** | **246** | **30** | **276** |

## Outstanding (skipped)

| ID | Screen | Acceptance criterion |
| --- | --- | --- |
| T-0310 | Event details and participation | Before joining, the Attendees box shows the user's attending friends with picture, full name and username, and the other attendees as a number |
| T-0311 | Event details and participation | After joining, all attendees are listed and the user's friends carry the "Friend" label |
| T-0312 | Event details and participation | The organizer and participants of an upcoming event see the "Invite friends" button; it opens a searchable friends list that loads more on request, with Invite buttons |
| T-0313 | Event details and participation | A friend already invited by the user, or already attending, is listed with a greyed-out Invite button and the "Invited" or "Attending" text |
| T-0314 | Event details and participation | After the user invites a friend, that friend's row shows the greyed-out Invite button and "Invited" without reopening the window |
| T-0315 | Event details and participation | A friend who has blocked the organizer, or whom the organizer has blocked, is listed with a greyed-out Invite button and "Can't be invited", with no reason |
| T-0316 | Event details and participation | An invited user sees who invited them at the top of the event details page; when several friends invited them, the first one is named, with the number of the others |
| T-0317 | Event details and participation | An invited user can join with the Join button, and the invitation is gone afterwards |
| T-0318 | Event details and participation | The organizer can still remove an attendee from the Attendees box |
| T-0319 | Event details and participation | When the server refuses an action on the event details page (for example joining, inviting or removing an attendee), the page shows the reason |
| T-0320 | Event details and participation | On the event details page, reloading the page shows the data without loading all of it from the server again, and a change the user makes there appears at once without a full reload |
| T-0332 | Event details and participation | During the check-in window a participant can check in by scanning the QR code, after allowing camera access, or by typing the code, and sees the result |
| T-0333 | Event details and participation | Scanning the QR code checks the participant in without typing; the participant is then back on the refreshed event's details page, which shows "Checked in" |
| T-0334 | Event details and participation | A participant sees whether they have checked in |
| T-0335 | Event details and participation | The organizer sees who has checked in and when, with the "x / y checked in" counter in the Attendees box |
| T-0336 | Event details and participation | Participants see a "Checked in" mark next to each participant who has checked in and the "x / y checked in" counter, without the times |
| T-0337 | Event details and participation | After checking in, the participant still shows as checked in after a page reload and when signed in on another device |
| T-0338 | Event details and participation | Checking in posts nothing in the event chat |
| T-0339 | Event details and participation | When a check-in is refused (for example a wrong code or a time outside the check-in window), the screen shows the reason |
| T-0340 | Event details and participation | On the event details page, reloading the page shows the check-in data without loading all of it from the server again, and a change the user makes there appears at once without a full reload |
| T-0341 | Event details and participation | On an event's details page, the user can add the event to their Google Calendar |
| T-0342 | Event details and participation | From an event's details page, the user can download the event as a calendar file (.ics) |
| T-0343 | Event details and participation | The downloaded .ics file opens in a calendar application other than Google Calendar |
| T-0348 | Event details and participation | On the event details page, a participant can check in from three hours before the event starts |
| T-0370 | Map | Users cannot scroll horizontally beyond a single world map on the event details page |
| T-0371 | Map | Only one world map is displayed on the event details page |
| T-0387 | Event chat | Users can access the relevant event chat from the event details page |
| T-0388 | Event chat | Navigation from the event details page opens the correct chat directly |
| T-0969 | Security, caching, devices and documents | On the event details page and its participant list, text from users containing markup or script is shown as plain text and does not run |
| T-0974 | Security, caching, devices and documents | Wherever an event's location is shown, a location typed by a user containing markup or script is shown as plain text and does not run |

## Ran and passed

| ID | Screen | Acceptance criterion | Result |
| --- | --- | --- | --- |
| T-0349 | Map | On the event window on the map, reloading the page shows the data without loading all of it from the server again, and a change the user makes there appears at once without a full reload | Passed (smoke) |
| T-0350 | Map | Map displays event locations as markers | Passed (smoke) |
| T-0351 | Map | Each marker represents a single event and is positioned accurately | Passed (smoke) |
| T-0352 | Map | Selecting a marker shows a preview with event name, date, and location | Passed (smoke) |
| T-0353 | Map | Users can navigate to the event detail page from the marker preview | Passed (smoke) |
| T-0354 | Map | Users can zoom in and out of the map | Passed (smoke) |
| T-0355 | Map | Users can move the map by dragging | Passed (smoke) |
| T-0356 | Map | Users can filter visible events by category, date, and location | Passed (smoke) |
| T-0357 | Map | Filtered results update markers correctly on the map | Passed (smoke) |
| T-0358 | Map | Map centers on the user’s location when permission is granted | Passed (smoke) |
| T-0359 | Map | User’s current location is displayed when permission is enabled | Passed (smoke) |
| T-0360 | Map | When location permission is denied, the map still opens and shows events | Passed (smoke) |
| T-0361 | Map | An event the user creates appears on the map without a full page reload | Passed (smoke) |
| T-0362 | Map | When several events are close together on the map, each one can still be told apart and selected | Passed (smoke) |
| T-0363 | Map | Users cannot zoom out beyond a single world view | Passed (smoke) |
| T-0364 | Map | No empty (white) area is visible at any zoom level, also when the map is moved up or down as far as it goes | Passed (smoke) |
| T-0365 | Map | The zoom limit applies both on the Map page opened from the navigation and on the map in the event creation screen | Passed (smoke) |
| T-0366 | Map | Users cannot scroll horizontally beyond a single world map | Passed (smoke) |
| T-0367 | Map | Only one world map is displayed | Passed (smoke) |
| T-0368 | Map | Event markers are consistently visible within the allowed map area | Passed (smoke) |
| T-0369 | Map | The map can be zoomed and moved, and it responds smoothly | Passed (smoke) |
| T-0372 | Map | The event window on the map shows the organizer's full name and username, with their profile picture | Passed (smoke) |
| T-0373 | Map | No past or cancelled event appears on the map | Passed (smoke) |
| T-0374 | Map | The map page loads once and does not reload by itself while it is open | Passed (smoke) |
| T-0375 | Map | An event another user creates appears on the open map without a page reload | Passed (smoke) |
| T-0376 | Map | When its organizer changes an event shown on the open map, the map shows the change without a page reload | Passed (smoke) |
| T-0377 | Map | When its organizer cancels an event shown on the open map, the map shows the cancellation without a page reload | Passed (smoke) |
| T-0384 | Event chat | Users can access event chats from the chat tab | Passed (smoke) |
| T-0385 | Event chat | Joined or organized event chats are listed in the chat tab | Passed (smoke) |
| T-0386 | Event chat | Selecting a chat opens the correct event chat | Passed (smoke) |
| T-0389 | Event chat | A user who is neither the event's organizer nor one of its participants cannot open the event's chat from any screen | Passed (smoke) |
| T-0390 | Event chat | Users who leave or are removed from an event lose chat access in the frontend | Passed (smoke) |
| T-0391 | Event chat | Users can view messages in an event chat | Passed (smoke) |
| T-0392 | Event chat | Users can send messages in an event chat | Passed (smoke) |
| T-0393 | Event chat | A message the user sends appears in the chat view right after sending, as the newest message | Passed (smoke) |
| T-0394 | Event chat | Opening an event's chat shows the messages of that event only | Passed (smoke) |
| T-0395 | Event chat | If the event is cancelled while a user has its chat open, the user can no longer send a message in it | Passed (smoke) |
| T-0396 | Event chat | When a user who has left, or was removed from, the event tries to open its chat, they are told so or taken back to the chat list | Passed (smoke) |
| T-0397 | Event chat | System-generated messages (join/leave) are displayed correctly in the chat | Passed (smoke) |
| T-0398 | Event chat | A past event's chat stays under the Past tab of the chat list until 48 hours after the event's start | Passed (smoke) |
| T-0399 | Event chat | 48 hours after the event's start, the chat no longer appears in the chat list | Passed (smoke) |
| T-0400 | Event chat | 48 hours after the event's start, the event details page shows "This event ended more than 48 hours ago. Chat is read-only." and the chat can still be opened from there, read-only | Passed (smoke) |
| T-0401 | Event chat | Active event chats remain visible and accessible | Passed (smoke) |
| T-0411 | Event chat | While an event chat is open, a new message from another participant appears without a page reload | Passed (smoke) |
| T-0412 | Event chat | While the chat list is open, a chat gets its unread message indicator when another participant posts in it, without a page reload | Passed (smoke) |
| T-0413 | Event chat | An empty chat list says so and suggests what the user can do next | Passed (smoke) |
| T-0414 | Event chat | In an active event chat, the poll button opens "New poll" with a question and options; "Add option" allows up to 4 options, and "Post poll" works only with a question and at least 2 options | Passed (smoke) |
| T-0415 | Event chat | A posted poll appears in the chat for every participant, each option with its vote count and percentage, and the total number of votes | Passed (smoke) |
| T-0416 | Event chat | Selecting an option counts the user's vote and highlights it; selecting another option moves the vote, so each person counts once, and the other participants see the counts change | Passed (smoke) |
| T-0417 | Event chat | In a past or cancelled event's chat, polls cannot be created or voted in | Passed (smoke) |
| T-0418 | Event chat | On the Chats screen, typing part of an event's name in "Search chats..." keeps only the chats whose event name contains the text, in any letter case, within the selected Active, Past or Cancelled tab; a text no chat matches shows "No matching conversations" and "Try a different search." | Passed (smoke) |
| T-0429 | Notifications and emails | Users can view event-related notifications in the application | Passed (smoke) |
| T-0430 | Notifications and emails | Notifications display correct type (create, update, cancel) | Passed (smoke) |
| T-0431 | Notifications and emails | The notification list shows the newest notifications first | Passed (smoke) |
| T-0432 | Notifications and emails | Users can navigate to related event from notification | Passed (smoke) |
| T-0433 | Notifications and emails | Read/unread state is reflected correctly in UI | Passed (smoke) |
| T-0434 | Notifications and emails | Users only see notifications intended for them | Passed (smoke) |
| T-0440 | Notifications and emails | Users can mark notifications as read directly from the notification list | Passed (smoke) |
| T-0441 | Notifications and emails | After the user marks one notification as read from the notification list, it shows as read | Passed (smoke) |
| T-0442 | Notifications and emails | A badge with the number of unread items appears on the notification bell only when there is at least one unread notification or a friend request waiting for an answer | Passed (smoke) |
| T-0443 | Notifications and emails | The badge on the notification bell disappears once all notifications are marked as read and no friend request is waiting for an answer | Passed (smoke) |
| T-0444 | Notifications and emails | Different notification types have different icons | Passed (smoke) |
| T-0455 | Notifications and emails | Leave event notifications are visible in the notification list | Passed (smoke) |
| T-0456 | Notifications and emails | Leave event notifications have a distinct icon | Passed (smoke) |
| T-0457 | Notifications and emails | "Mark All as Read" button is visible on the notifications page | Passed (smoke) |
| T-0458 | Notifications and emails | All notifications are marked as read after clicking the button | Passed (smoke) |
| T-0459 | Notifications and emails | After selecting "Mark All as Read", every notification shows as read without a page reload | Passed (smoke) |
| T-0460 | Notifications and emails | Users can select multiple notifications | Passed (smoke) |
| T-0461 | Notifications and emails | Users can use "Select All" to select all notifications | Passed (smoke) |
| T-0462 | Notifications and emails | Users can delete selected notifications | Passed (smoke) |
| T-0463 | Notifications and emails | Deleted notifications are removed from the list | Passed (smoke) |
| T-0468 | Notifications and emails | A received friend request and an accepted friend request each appear in the notification list with their own type icon | Passed (smoke) |
| T-0469 | Notifications and emails | Selecting a friend request notification opens the profile of the user it is about | Passed (smoke) |
| T-0470 | Notifications and emails | Friend request notifications can be marked as read and deleted, one at a time or several at once | Passed (smoke) |
| T-0471 | Notifications and emails | When a request is accepted, declined or cancelled, the notification the recipient received for it no longer appears in their list the next time the list loads | Passed (smoke) |
| T-0472 | Notifications and emails | Existing notifications keep their icons and still open their event | Passed (smoke) |
| T-0473 | Notifications and emails | While the user is in the application, a new notification appears in the notification list without a page reload | Passed (smoke) |
| T-0474 | Notifications and emails | While the user is in the application, the unread notification count changes when a new notification arrives, without a page reload | Passed (smoke) |
| T-0475 | Notifications and emails | An empty notification list says so and suggests what the user can do next | Passed (smoke) |
| T-0476 | Notifications and emails | The Notifications screen has the tabs All, Friends, Activity, Updates and Reminders, each with its count | Passed (smoke) |
| T-0477 | Notifications and emails | Friends shows friend requests and accepted requests; Activity shows joins, leaves, new events, invitations and chat messages; Updates shows changed, cancelled and deleted events; Reminders shows event reminders | Passed (smoke) |
| T-0478 | Notifications and emails | Typing in "Search notifications..." keeps, within the selected tab, the notifications whose text or event title contains the typed text, in any letter case; a word that names a kind of notification, such as "reminder" or "friend request", also keeps all notifications of that kind | Passed (smoke) |
| T-0496 | Friends tab | The bottom navigation has a Friends entry that opens the Friends tab, and the tab contains the friends, user search, incoming requests and sent requests sections | Passed (smoke) |
| T-0497 | Friends tab | The number on the Friends entry equals the pending requests the user has received; sent requests are not counted. The number is correct each time a screen opens, and it changes without a page reload when a request arrives, is answered or is cancelled | Passed (smoke) |
| T-0498 | Friends tab | The friends section shows each friend's profile picture, username and full name, and a friend removed from the list disappears from it | Passed (smoke) |
| T-0499 | Friends tab | The search starts by itself shortly after the user stops typing, not for every character | Passed (smoke) |
| T-0500 | Friends tab | The results shown always belong to the latest text in the search box | Passed (smoke) |
| T-0501 | Friends tab | Accepting an incoming request moves the sender into the friends section and removes the request from the incoming section; declining removes it from the incoming section | Passed (smoke) |
| T-0502 | Friends tab | Cancelling a sent request removes it from the sent requests section | Passed (smoke) |
| T-0503 | Friends tab | Selecting a user in any section opens their profile, and selecting one's own account in the search results opens one's own profile tab | Passed (smoke) |
| T-0504 | Friends tab | When the backend refuses an action, the reason is shown | Passed (smoke) |
| T-0505 | Friends tab | On the Friends tab, reloading the page shows the data without loading all of it from the server again, and a change the user makes there appears at once without a full reload | Passed (smoke) |
| T-0508 | Friends tab | The Friends tab has a blocked users section that lists the blocked users page by page, and selecting one opens their profile | Passed (smoke) |
| T-0509 | Friends tab | Unblocking asks for confirmation, says the friendship is not restored, and removes the user from the section | Passed (smoke) |
| T-0510 | Friends tab | The search box says that it searches by username | Passed (smoke) |
| T-0511 | Friends tab | When the request limit refuses a search or a friend request, the screen shows a message saying so | Passed (smoke) |
| T-0512 | Friends tab | Typing a name letter by letter with pauses, and loading more results, works without being refused by the request limit | Passed (smoke) |
| T-0513 | Friends tab | While the user is in the application, the number on the Friends entry goes up when another user sends them a friend request, without a page reload | Passed (smoke) |
| T-0517 | Friends tab | Each empty section of the Friends tab (friends, incoming requests, sent requests, blocked users) says it is empty and suggests what the user can do next | Passed (smoke) |
| T-0518 | Friends tab | A user search with no results says so and suggests what the user can do next | Passed (smoke) |
| T-0519 | Friends tab | Opening the Friends tab shows the "Discover" section first, headed "People you may know", with at most 8 people | Passed (smoke) |
| T-0521 | Friends tab | Selecting Add next to a person sends a friend request, shows "Friend request sent", removes them from Discover and adds them to Sent | Passed (smoke) |
| T-0522 | Friends tab | When nobody is left to suggest, Discover says "No suggestions right now. Search by username to find people." | Passed (smoke) |
| T-0523 | Friends tab | Each friend in the Friends section has a Block button that asks "Block this person?" before blocking | Passed (smoke) |
| T-0524 | Friends tab | After the user confirms, the person disappears from Friends and appears in the Blocked section | Passed (smoke) |
| T-0525 | Own profile and account settings | On the own profile, the Favourites tab shows the events the user saved before this change, and the rest of the profile tab still works | Passed (smoke) |
| T-0526 | Own profile and account settings | On the own profile's Upcoming, Past, Cancelled and Favourites tabs, reloading the page shows the data without loading all of it from the server again, and a change the user makes there appears at once without a full reload | Passed (smoke) |
| T-0528 | Own profile and account settings | Profile page accessible within application | Passed (smoke) |
| T-0529 | Own profile and account settings | Profile page displays backend-provided user data | Passed (smoke) |
| T-0537 | Own profile and account settings | Users can save events for later access from the frontend | Passed (smoke) |
| T-0538 | Own profile and account settings | Saved events are accessible from the user profile | Passed (smoke) |
| T-0539 | Own profile and account settings | Users can remove events from their saved list from the frontend | Passed (smoke) |
| T-0540 | Own profile and account settings | After saving or removing an event, the event shows at once as saved or not saved, and the Favourites tab matches | Passed (smoke) |
| T-0541 | Own profile and account settings | The Upcoming, Past, Cancelled and Favourites tabs of the profile each show 4 events at first | Passed (smoke) |
| T-0542 | Own profile and account settings | Past events are sorted by latest date | Passed (smoke) |
| T-0543 | Own profile and account settings | In the Upcoming, Past, Cancelled and Favourites tabs, "View more" (with the number of remaining events) is shown when the tab has more than 4 events | Passed (smoke) |
| T-0544 | Own profile and account settings | Selecting "View more" shows up to 4 more events | Passed (smoke) |
| T-0545 | Own profile and account settings | The edit profile button is not placed as if it edited only the bio | Passed (smoke) |
| T-0546 | Own profile and account settings | Users can edit their full name, bio and interests from the edit profile screen | Passed (smoke) |
| T-0547 | Own profile and account settings | Users can discard their changes with the discard button on the edit profile screen | Passed (smoke) |
| T-0548 | Own profile and account settings | All edited fields revert to their previous values after discard | Passed (smoke) |
| T-0549 | Own profile and account settings | No changes are saved when discard is used | Passed (smoke) |
| T-0562 | Own profile and account settings | A full name can be changed, and saving is refused when the field is empty or contains only spaces, with no stand-in name saved in its place | Passed (smoke) |
| T-0563 | Own profile and account settings | A user can upload a photo and sees it as their profile picture after the upload | Passed (smoke) |
| T-0564 | Own profile and account settings | A user can switch from an uploaded photo to an icon, and from an icon to an uploaded photo, and the choice is still there after signing out and in again | Passed (smoke) |
| T-0565 | Own profile and account settings | A file above the size limit or in a format that is not accepted is refused, and the user is told which of the two it was | Passed (smoke) |
| T-0566 | Own profile and account settings | A user can choose a banner, and can keep a profile without one | Passed (smoke) |
| T-0567 | Own profile and account settings | The user is told when a photo upload has succeeded | Passed (smoke) |
| T-0568 | Own profile and account settings | The profile tab shows one row of tabs, Upcoming, Past, Cancelled, Favourites and Invitations, with no separate Events tab, and only the selected tab's content is visible | Passed (smoke) |
| T-0569 | Own profile and account settings | The Upcoming, Past and Cancelled tabs each include both the events the user organizes and the ones they joined | Passed (smoke) |
| T-0570 | Own profile and account settings | A cancelled event appears in the cancelled tab of its organizer and of each participant, and in no other tab | Passed (smoke) |
| T-0574 | Own profile and account settings | On the profile page, a user signed in with an email address and password can upload a photo, and it becomes their profile picture | Passed (smoke) |
| T-0575 | Own profile and account settings | When the backend refuses a photo, the reason is shown | Passed (smoke) |
| T-0576 | Own profile and account settings | After an upload, the cached profile data shows the new photo without fetching it again | Passed (smoke) |
| T-0577 | Own profile and account settings | The profile tab has a Friends section; Accepted shows the user's friends and Requests shows their friend requests, both coming from the backend | Passed (smoke) |
| T-0578 | Own profile and account settings | On the profile tab's Friends section, reloading the page shows the data without loading all of it from the server again, and a change the user makes there appears at once without a full reload | Passed (smoke) |
| T-0599 | Own profile and account settings | Each empty tab of the user's own profile (Upcoming, Past, Cancelled, Favourites, Invitations) says it is empty and suggests what the user can do next | Passed (smoke) |
| T-0600 | Own profile and account settings | Unblocking a user from the Blocked part of the own profile's Friends section tells the user, before they confirm, that unblocking does not restore the friendship | Passed (smoke) |
| T-0601 | Own profile and account settings | Unblocking a user from Blocked people on the Manage account page tells the user, before they confirm, that unblocking does not restore the friendship | Passed (smoke) |
| T-0602 | Own profile and account settings | The profile's Friends section has the sub-tabs Accepted, Requests and Blocked with their counts; Blocked lists blocked users, or says "You have not blocked anyone." | Passed (smoke) |
| T-0603 | Own profile and account settings | In the profile's Friends section, Block next to a friend blocks at once, moves them from Accepted to Blocked, and shows "User blocked" | Passed (smoke) |
| T-0604 | Own profile and account settings | In the profile's Friends section, Remove next to a friend deletes the friendship at once, removes them from Accepted, and shows "Friend removed" | Passed (smoke) |
| T-0605 | Own profile and account settings | "Account details" on the Manage account page shows the account's email, username, "Member since" date and sign-in method, and "Edit public profile" opens the profile tab | Passed (smoke) |
| T-0606 | Own profile and account settings | "Send reset email" under "Change password" sends a reset link to the account's email and shows "Reset link sent. Check your email." | Passed (smoke) |
| T-0607 | Own profile and account settings | "Blocked people" lists the users the account blocked, or says "You have not blocked anyone." | Passed (smoke) |
| T-0608 | Own profile and account settings | On the Manage account page, the notification settings have four switches, all on at first: Friend requests, Invitations, Event chat and Reminders | Passed (smoke) |
| T-0609 | Own profile and account settings | Turning a switch off on Manage account hides that kind of notification from the Notifications screen and from the count on the bell; turning it on again shows them again | Passed (smoke) |
| T-0610 | Own profile and account settings | With all four switches off, a warning from an administrator still appears on the Notifications screen and in the count on the bell | Passed (smoke) |
| T-0611 | Own profile and account settings | After a notification switch is turned off on one device, signing in to the same account on another browser or device shows all four switches on | Passed (smoke) |
| T-0612 | Own profile and account settings | After a home city is set on one device, signing in to the same account on another browser or device shows no home city, and the Map there opens on all locations | Passed (smoke) |
| T-0613 | Own profile and account settings | On Manage account, choosing a "Home city" that has events shows "Home city set to X."; opening the Map afterwards shows that place, with the Location filter set to that city and only that city's events on the map | Passed (smoke) |
| T-0614 | Own profile and account settings | Selecting "Clear" next to the home city, then opening the Map, shows the Location filter on "All locations" and the events of every city on the map again | Passed (smoke) |
| T-0615 | Own profile and account settings | "Log out of this device" asks "Log out?"; "Stay signed in" keeps the session and "Log out" signs the user out | Passed (smoke) |
| T-0616 | Own profile and account settings | "Delete account" asks "Delete this account?" and keeps "Delete forever" disabled until the account's username is typed | Passed (smoke) |
| T-0674 | Warnings and suspension (user side) | A user with a waiting warning sees the dialog with the reason on whichever screen they are on, and can continue only after selecting "I understand" | Passed (smoke) |
| T-0675 | Warnings and suspension (user side) | Two waiting warnings appear one after the other, marked "1 of 2" and "2 of 2" | Passed (smoke) |
| T-0676 | Warnings and suspension (user side) | An acknowledged warning does not appear again, also on another device | Passed (smoke) |
| T-0677 | Warnings and suspension (user side) | The user's waiting warnings are not kept in the client-side cache; a new warning is shown when the user next uses the application | Passed (smoke) |
| T-0678 | Warnings and suspension (user side) | A warning stands out in the notification list and shows its reason | Passed (smoke) |
| T-0679 | Warnings and suspension (user side) | Selecting a warning that has not been acknowledged opens the warning dialog with "I understand" | Passed (smoke) |
| T-0680 | Warnings and suspension (user side) | Selecting a warning that has been acknowledged shows it to read again with a Close button, and the application stays usable | Passed (smoke) |
| T-0681 | Warnings and suspension (user side) | A suspended user who signs in with email and password sees that the account is suspended and the reason, with no request to contact anyone, and does not get into the application | Passed (smoke) |
| T-0682 | Warnings and suspension (user side) | A user suspended while signed in is signed out at their next action and sees the suspension message on the sign-in page | Passed (smoke) |
| T-0683 | Warnings and suspension (user side) | A user made an administrator while signed in is signed out at their next action | Passed (smoke) |
| T-0786 | Administrator sign-in and panel | An administrator account signing in by email and password sees the verification step on the sign-in page before any other screen | Passed (smoke) |
| T-0787 | Administrator sign-in and panel | An administrator without a linked app sees a QR code to link one and can then enter the first code; an administrator with a linked app is asked for the code | Passed (smoke) |
| T-0788 | Administrator sign-in and panel | A refused code shows the reason | Passed (smoke) |
| T-0789 | Administrator sign-in and panel | The step offers a way to go back to the sign-in page, which signs the administrator out | Passed (smoke) |
| T-0790 | Administrator sign-in and panel | An administrator whose code has not been accepted, and who has not signed out, cannot reach any other screen of the application and is brought back to the step | Passed (smoke) |
| T-0791 | Administrator sign-in and panel | After signing out and signing in again, the administrator is asked for a new code | Passed (smoke) |
| T-0792 | Administrator sign-in and panel | Accounts that are not administrators never see the step and sign in as before | Passed (smoke) |
| T-0848 | Administrator sign-in and panel | After the authenticator code the administrator lands in the panel; there is no Admin button and no user navigation, and every user screen, except the read-only home page, map and event details, sends an administrator to the panel | Passed (smoke) |
| T-0849 | Administrator sign-in and panel | Panel header: Users, Events, Audit log and Reports; User view (read-only), My account and Sign out | Passed (smoke) |
| T-0850 | Administrator sign-in and panel | Users tab: the user total, the Administrators, Suspended and With warnings counters with their numbers, filtering the list together with the search, and each user's row with picture, full name, username, the Admin or User label, the number of warnings and the account status; an administrator's row shows the label only | Passed (smoke) |
| T-0851 | Administrator sign-in and panel | A user's details show account data, the "Friends only" mark when the profile is friends only, status and number of warnings | Passed (smoke) |
| T-0852 | Administrator sign-in and panel | A user's details list the events they organize and joined, each opening the panel's event details | Passed (smoke) |
| T-0853 | Administrator sign-in and panel | A user's details list their friends, the users they blocked and the users who blocked them | Passed (smoke) |
| T-0854 | Administrator sign-in and panel | A user's details show the warning history with when each warning was given, the reason and what it was about, a Withdraw button, and withdrawn warnings marked as withdrawn | Passed (smoke) |
| T-0855 | Administrator sign-in and panel | An account with three or more warnings that is not suspended shows a note that suspension is not automatic | Passed (smoke) |
| T-0856 | Administrator sign-in and panel | A suspended account shows a banner with the suspension date and its effects | Passed (smoke) |
| T-0857 | Administrator sign-in and panel | Warn: a required written reason, and from the third warning a note that the account is not suspended automatically | Passed (smoke) |
| T-0858 | Administrator sign-in and panel | Suspend and Lift suspension: each lists what will happen and is confirmed only with a written reason | Passed (smoke) |
| T-0859 | Administrator sign-in and panel | Withdraw: a confirmation that the warning was given by mistake | Passed (smoke) |
| T-0860 | Administrator sign-in and panel | Make admin: the dialog lists what will be removed, and is confirmed by typing the user's username | Passed (smoke) |
| T-0861 | Administrator sign-in and panel | An administrator's details: picture, name, username, Admin label and the date they became an administrator, with no actions | Passed (smoke) |
| T-0862 | Administrator sign-in and panel | Events tab: the event counts, the four tabs All events, Upcoming, Past and Cancelled, the search within the selected tab, and loading more on request | Passed (smoke) |
| T-0863 | Administrator sign-in and panel | The panel's event details, with the participant list, the Admin label next to participants who are now administrators, and why a cancelled event was cancelled; Open event chat, where the administrator can read the event's chat; and Remove event | Passed (smoke) |
| T-0864 | Administrator sign-in and panel | Audit log tab: each action with time, administrator, action, target and details, newest first, loading more on request | Passed (smoke) |
| T-0865 | Administrator sign-in and panel | My account: picture, name, username, Admin label, the date they became an administrator, the number of reports they closed, the reports assigned to them and the reports they closed | Passed (smoke) |
| T-0866 | Administrator sign-in and panel | Read-only view of the home page, the map and event details, with a banner that says it is read-only and leads back to the panel, and every action disabled | Passed (smoke) |
| T-0867 | Administrator sign-in and panel | When a user is made an administrator, the panel's event details of the upcoming events they organized say that the event was cancelled because its organizer became an administrator, but not that the participants were told why | Passed (smoke) |
| T-0868 | Administrator sign-in and panel | The panel shows real event photos and real profile pictures, not the mockup's sample images | Passed (smoke) |
| T-0869 | Administrator sign-in and panel | The mockup's previews, developer notes, sprint labels and sample data are not in the application | Passed (smoke) |
| T-0870 | Administrator sign-in and panel | A refused action shows the reason | Passed (smoke) |
| T-0871 | Administrator sign-in and panel | The panel's data is not kept in the client-side cache | Passed (smoke) |
| T-0919 | Administrator sign-in and panel | The Reports tab shows the open reports with their number at the top and all reports below, newest first, loading more on request, each with reporter, item, reason, time and status | Passed (smoke) |
| T-0920 | Administrator sign-in and panel | The red number of open reports next to the Reports tab changes while the panel is open | Passed (smoke) |
| T-0921 | Administrator sign-in and panel | The list of open reports on the Reports tab updates while it is open | Passed (smoke) |
| T-0922 | Administrator sign-in and panel | A report's details show the reporter, the item with its open button, the reason, the description, the time and where the report was sent from (event details page, event chat or profile) | Passed (smoke) |
| T-0923 | Administrator sign-in and panel | A chat report also shows a button to the event's details and the saved chat messages, with the reported message marked | Passed (smoke) |
| T-0924 | Administrator sign-in and panel | An open report offers Dismiss, Warn the user, Remove the reported content and Suspend the user | Passed (smoke) |
| T-0925 | Administrator sign-in and panel | On a report's details, removal is not offered for a profile report or for content already removed, and the screen says why | Passed (smoke) |
| T-0926 | Administrator sign-in and panel | On an event report's details, the screen says that warning and suspending apply to the organizer | Passed (smoke) |
| T-0927 | Administrator sign-in and panel | On a report about a user who is now an administrator, Warn the user and Suspend the user are unavailable and the screen says so | Passed (smoke) |
| T-0928 | Administrator sign-in and panel | A closed report shows its outcome and no actions | Passed (smoke) |
| T-0929 | Administrator sign-in and panel | "Remove event" asks for confirmation, which says the event is marked as removed and not deleted, and removes the event through the backend | Passed (smoke) |
| T-0930 | Administrator sign-in and panel | A removed event's details say it was removed, when, and that it was not deleted; the Events tab marks it as removed | Passed (smoke) |
| T-0931 | Administrator sign-in and panel | "Remove message" asks for confirmation and removes the message through the backend; the message then shows as removed | Passed (smoke) |
| T-0932 | Administrator sign-in and panel | A user's details show the reports about them, including their events' reports marked with the event, and the reports they made, with status and date; each report in these lists opens its details | Passed (smoke) |
| T-0933 | Administrator sign-in and panel | An administrator's details show no report history | Passed (smoke) |
| T-0934 | Administrator sign-in and panel | The panel's "My account" screen shows the number of reports this administrator closed, by dismissing them or acting on them | Passed (smoke) |
| T-0935 | Administrator sign-in and panel | The Reports tab, the report details, the panel's event details and chat view, the user details and the My account screen show real data from the application, not sample data | Passed (smoke) |
| T-0936 | Administrator sign-in and panel | An administrator can send an invitation to an email address from the administrator panel | Passed (smoke) |
| T-0937 | Administrator sign-in and panel | The invited person receives an email containing the invite code | Passed (smoke) |
| T-0938 | Administrator sign-in and panel | The invite code has 8 characters, not counting the hyphen, written in the form ABCD-2345 | Passed (smoke) |
| T-0940 | Administrator sign-in and panel | Every invitation sent appears in the Audit log tab of the administrator panel | Passed (smoke) |
| T-0941 | Administrator sign-in and panel | A signed-in user account sees no entry for the administrator panel anywhere in its navigation | Passed (smoke) |
| T-0942 | Administrator sign-in and panel | A signed-in user account that opens the panel's address directly does not see the panel | Passed (smoke) |
| T-0944 | Administrator sign-in and panel | Searching the Users tab for part of a username, in any letter case, finds the matching users | Passed (smoke) |
| T-0945 | Administrator sign-in and panel | Searching the Events tab for part of an event title, in any letter case, finds the matching events | Passed (smoke) |
| T-0946 | Administrator sign-in and panel | The Users tab loads more users on request | Passed (smoke) |
| T-0947 | Administrator sign-in and panel | A search in the Users tab finds a user who was not yet loaded in the list | Passed (smoke) |
| T-0948 | Administrator sign-in and panel | A search in the Events tab finds an event that was not yet loaded in the list | Passed (smoke) |
| T-0950 | Administrator sign-in and panel | An open report that nobody has taken shows "Unassigned" with "Assign to me" and "Assign to another", which opens a list of administrators | Passed (smoke) |
| T-0951 | Administrator sign-in and panel | After assigning, the report shows its assignee, the Reports list shows "Assigned to X", and the audit log records the assignment | Passed (smoke) |
| T-0955 | Administrator sign-in and panel | With at least one open report assigned to them and one report they closed, an administrator's My account shows "Assigned to you" with the number of open reports assigned to them, and the lists "Assigned to you · N" and "Closed by you · N"; selecting a report in either list opens its details; a list with no reports is not shown | Passed (smoke) |
| T-0956 | Administrator sign-in and panel | My account shows the administrator's own audit log entries under "Activity", 5 at first with "See more" | Passed (smoke) |
| T-0957 | Administrator sign-in and panel | The Audit log can be filtered by administrator ("Name or @username"), by action and by date, and the filters work together; "Clear", above the filters, resets all three, and when nothing matches, "No matching audit entries" is shown with a "Clear filters" button | Passed (smoke) |
| T-0958 | Administrator sign-in and panel | Selecting a user in the Target column of the Audit log opens that user's details in the panel, and selecting an event opens the panel's event details | Passed (smoke) |
| T-0959 | Security, caching, devices and documents | Application displays correctly on mobile, tablet, and desktop | Passed (smoke) |
| T-0960 | Security, caching, devices and documents | Frequently accessed data on the registration screen, the home page, the event window on the map, the profile tab, the edit profile screen, the participant list, event chat and event details is kept on the device, and the same data is not requested from the server again without need | Passed (smoke) |
| T-0961 | Security, caching, devices and documents | Reloading the page does not fetch again what is already kept on the device | Passed (smoke) |
| T-0962 | Security, caching, devices and documents | A change the user makes appears in the lists kept on the device without those lists being fetched again, for example after creating an event | Passed (smoke) |
| T-0963 | Security, caching, devices and documents | Cached data is refreshed or invalidated when it becomes stale, including after a user changes their profile | Passed (smoke) |
| T-0964 | Security, caching, devices and documents | Caching does not alter the data shown to the user | Passed (smoke) |
| T-0968 | Security, caching, devices and documents | On event cards, text from users containing markup or script is shown as plain text and does not run | Passed (smoke) |
| T-0970 | Security, caching, devices and documents | In event chat, text from users containing markup or script is shown as plain text and does not run | Passed (smoke) |
| T-0971 | Security, caching, devices and documents | On profiles, text from users containing markup or script is shown as plain text and does not run | Passed (smoke) |
| T-0972 | Security, caching, devices and documents | In the Friends tab, text from users containing markup or script is shown as plain text and does not run | Passed (smoke) |
| T-0973 | Security, caching, devices and documents | In notifications, text from users containing markup or script is shown as plain text and does not run | Passed (smoke) |
| T-0975 | Security, caching, devices and documents | The event window on the map displays event titles, locations and organizer names containing quotation marks, markup or script as plain text | Passed (smoke) |
| T-0976 | Security, caching, devices and documents | On a screen whose data was cached, a change made elsewhere (for example a new notification or a new chat message) appears without a page reload | Passed (smoke) |
| T-0978 | Security, caching, devices and documents | Each action that changes data (for example saving the profile, creating, editing, joining, leaving or cancelling an event, sending or answering a friend request, blocking, reporting) shows a clear message when it succeeds | Passed (smoke) |
| T-0979 | Security, caching, devices and documents | Each action that changes data shows a clear message when it fails | Passed (smoke) |
| T-0980 | Security, caching, devices and documents | Every action that cannot be undone asks for confirmation before it is carried out | Passed (smoke) |
| T-0981 | Security, caching, devices and documents | On a phone-sized screen, every screen of the application can be read and its actions completed | Passed (smoke) |

## Vitest

854 tests in 122 files, 0 failed. Grouped roughly as: lib 307, pages 281, components 246, app 13, hooks 7.
