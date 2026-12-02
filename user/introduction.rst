Introduction
============

Veyon is an application that lets you monitor and control a group of computers (e.g. classrooms) on a central computer (e.g. an instructor's computer) and use various features and modes.


Program start and login
------------------------

.. index:: Start menu, Desktop icon

The program is started via the start menu or a desktop icon:

.. figure:: images/desktop-symbol.png
   :alt: Veyon Master desktop icon
   :class: image-drop-shadow
   :align: center

.. index:: Login, Username, Password

Depending on the system configuration you will be prompted for your username and your password:

.. figure:: images/LogonDialog.png
   :alt: Veyon Logon dialog with fields for username and password
   :class: image-drop-shadow
   :align: center

Enter your username and password here or – if given – the credentials of a special teacher account. If the entered data is correct and and a login can be performed, the program will start. Otherwise, the login will be denied and an error message will be displayed. In this case you can try the login with corrected data again.


User interface
--------------

.. index:: User interface, Toolbar, Monitor view, Status bar

After the program start you will see the user interface with the toolbar (1), the monitor view (2) and the status bar with various controls (3):

.. figure:: images/master-user-interface.png
   :alt: Veyon Master main window with the toolbar at the top (1), the monitor view in the middle (2) and the status bar at the bottom (3)
   :class: image-drop-shadow
   :align: center

The toolbar contains a number of buttons for activating different features. A detailed description of the individual features can be found in chapter :ref:`ProgramFeatures`. The appearance and behavior of the toolbar can be customized as described in section :ref:`Toolbar`.

In the monitor view computers are displayed in a tile view. Depending on the system configuration and previous program starts you can already see the computers at your current location here. The :ref:`computer select panel <ComputerSelectPanel>` allows you to show or hide individual computers or entire locations.

The elements in the status bar are used to control the program interface and are described in detail in the following section.

.. index:: Keyboard shortcuts, Full screen, Reload

Press :kbd:`F5` to reload the list of locations and computers, e.g. after your administrator has changed the computer assignments. With :kbd:`F11` you can switch the main window to full screen mode and back.


Status bar
----------

Using the :guilabel:`Locations & computers` and :guilabel:`Screenshots` buttons, you can open and close the :ref:`computer select panel <ComputerSelectPanel>` and the :ref:`screenshots panel <ScreenshotsPanel>`. The :guilabel:`Slideshow` and :guilabel:`Spotlight` buttons open the :ref:`slideshow panel <SlideshowPanel>` and the :ref:`spotlight panel <SpotlightPanel>` above the monitoring view. The size of all panels can be changed by dragging the border between them with the mouse. Veyon Master remembers which panels are open and their sizes for the next program start.

The search bar (:guilabel:`Search users and computers`) allows you to filter the computers displayed using computer names or user names as search terms. Technically savvy users can even enter regular expressions here to define advanced search filters.

The |powered-on| (:guilabel:`Only show powered on computers`) button hides all computers that are not powered on, not connected or not accessible for other reasons. This makes it possible to monitor a large number of computers or partially occupied rooms at the same time while concentrating on the computers that are actually switched on.

The |logged-on-users| (:guilabel:`Only show computers with logged on users`) button hides all computers on which no users are logged in. This makes it possible to monitor a large number of computers or partially occupied rooms at the same time while concentrating on the computers actually in use.

Use the slider to control the size of the computer screens displayed. When holding then :kbd:`Ctrl` key, the size can also be changed using the mouse scroll wheel. If the button |zoom-fit-best| (:guilabel:`Adjust size of computer icons automatically`) to the right of it is activated, the size is adjusted automatically so that all displayed computers fit into the monitoring view, e.g. when computers are added or hidden or the window size changes. Deactivate the button again to set the size manually.

It is also possible to use a custom computer arrangement, e.g. to represent the actual arrangement of computers in classrooms. After clicking the button |exchange-positions-zorder| (:guilabel:`Use custom computer arrangement`) each computer individually or a selection of computers can be moved with the left mouse button pressed and arranged as desired. To align all computers in the custom arrangement, click the |align-grid| (:guilabel:`Align computers to grid`) button. If you want to use the sorted standard arrangement again, simply deactivate the |exchange-positions-zorder| button.

If you press and hold the |exchange-positions-zorder| button, a menu with the entries :guilabel:`Load computer positions` and :guilabel:`Save computer positions` opens. This allows you to save the current arrangement to a file (JSON format) and load it again later, e.g. to use prepared arrangements for different rooms.

The |help-about| button (:guilabel:`About`) opens a dialog with information about Veyon such as version, manufacturer and license terms.

.. |zoom-fit-best| image:: images/zoom-fit-best.png
  :alt: Icon: square with arrows pointing in all four directions
  :scale: 20%
  :align: middle

.. |align-grid| image:: images/align-grid.png
  :alt: Icon: four squares aligned to a grid
  :scale: 20%
  :align: middle

.. |exchange-positions-zorder| image:: images/exchange-positions-zorder.png
  :alt: Icon: two squares swapping positions
  :scale: 20%
  :align: middle

.. |powered-on| image:: images/powered-on.png
  :alt: Icon: power symbol
  :scale: 20%
  :align: middle

.. |logged-on-users| image:: images/logged-on-users.png
  :alt: Icon: two persons
  :scale: 20%
  :align: middle

.. |help-about| image:: images/help-about.png
  :alt: Icon: letter i in a circle
  :scale: 20%
  :align: middle


.. _Toolbar:

Toolbar
-------

You can customize the appearance and behavior of the toolbar. A right click on either a free section or a button opens a context menu with several entries:

.. image:: images/toolbar-contextmenu.png
   :alt: Toolbar context menu with the entries "Disable tooltips" and "Show icons only"
   :align: center

If you click the entry :guilabel:`Disable tooltips` no tooltips will be displayed anymore whenever you hover the mouse over the buttons. You can open the context menu at any time and uncheck the item again.

The :guilabel:`Show icons only` option gives a compact view of the toolbar buttons by hiding the labels and displaying only icons. On smaller screens this option may be necessary to display all buttons.

.. _ComputerSelectPanel:

Computer select panel
---------------------

.. index:: Computer select panel

The :guilabel:`Locations & computers` button in the status bar opens the computer select panel. This panel displays all available computer locations in a tree structure. You can expand individual location entries by clicking on the corresponding symbol in front of them.

You can activate individual computers or entire locations by checking them. All checked computers will then be displayed in the monitoring view. Besides the computer name, the panel shows the logged on user and the time since when the user is logged in.

The search field (:guilabel:`Search computers`) at the top of the panel lets you quickly find locations and computers. The list then only displays entries containing the search term. Depending on the system configuration, the search field may be hidden.

.. figure:: images/computer-room-management.png
   :alt: Computer select panel with a tree of rooms and computers on the left, next to the monitor view showing the screens of the selected computers
   :class: image-drop-shadow
   :align: center

With the :guilabel:`Save computer/user list` button you can save the list of computers and logged in users in a CSV file. Typical use cases for this are subsequent presence checks or IT-based exams.

Depending on the system configuration, the button :guilabel:`Add location` is also available. This allows you to add more computer locations to the view. A click on the button opens a dialog where you can see all available locations:

.. figure:: images/LocationDialog.png
   :alt: Dialog "Select location" with a search filter and a list of rooms
   :class: image-drop-shadow
   :align: center

You can filter the list using the input field, i.e. enter a search term. The list then only displays the location names containing the specified search term. Advanced users can also use regular expressions for the filter. Next you can select the location and confirm with :guilabel:`OK`. The selected location is now available in the location list until the next program start. You can also remove a previously added location by clicking on the location and pressing the :kbd:`Del` key.

.. note:: If your administrator has configured Veyon Master to only show the current location and the location of your computer cannot be determined, the message :guilabel:`Location detection failed` is shown and no locations are displayed at all. In this case contact your administrator.

.. _ScreenshotsPanel:

Screenshots panel
-----------------

.. index:: Screenshots panel

Using the screenshot management panel, you can view and delete all captured screenshots. Information on how to take screenshots are given in the :ref:`Program features <ProgramFeatures>` chapter in section :ref:`Screenshot <FeatureScreenshot>`.

.. figure:: images/ScreenshotManagementPanel.png
   :alt: Screenshots panel with a list of screenshots, a preview of the selected screenshot, its user, date, time and computer, and the buttons "Show" and "Delete"
   :class: image-drop-shadow
   :align: center

You can now select individual screenshots from the list. Details of the screenshot, such as the date it was taken, user name, and computer, are then displayed in the table below. The :guilabel:`Show` button or a double-click in the list displays the selected screenshot in full size. If you no longer need the screenshot, you can permanently delete it using the :guilabel:`Delete` button. You can also select multiple screenshots (e.g. while holding the :kbd:`Ctrl` key) and delete them at once after a confirmation. Please note that this process cannot be undone and the files will not be moved to the trash.

.. _SlideshowPanel:

Slideshow panel
---------------

.. index:: Slideshow

The :guilabel:`Slideshow` button in the status bar opens the slideshow panel. It shows the computers displayed in the monitoring view one after another in a large view. Use the buttons :guilabel:`Previous` and :guilabel:`Next` to switch to the previous or next computer manually. The :guilabel:`Start/pause` button starts the automatic slideshow or pauses it. With the :guilabel:`Duration` slider you can set how long each computer is displayed (1 to 10 seconds, 3 seconds by default).

The :guilabel:`View in separate window` button shows the slideshow in a separate, maximized window, e.g. on a second screen or a projector. Click the button again to move the slideshow back into the main window.

.. _SpotlightPanel:

Spotlight panel
---------------

.. index:: Spotlight

The :guilabel:`Spotlight` button in the status bar opens the spotlight panel. It displays individual computers that you want to keep an eye on in a larger view. To add computers, click them with the middle mouse button in the monitoring view or select them and click the :guilabel:`Add selected computers` button. To remove computers, click them with the middle mouse button in the spotlight panel or select them there and click the :guilabel:`Remove selected computers` button.

As long as the :guilabel:`Update computers in realtime` button is activated (default), the screens of the computers in the spotlight panel are updated in real time like in a remote view. Deactivate the button to update them in the same interval as the monitoring view.
