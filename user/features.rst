.. _ProgramFeatures:

Program features
================

Veyon offers a variety of features that let you control and access computers. All available features are accessible through the buttons in the toolbar as well as the context menu of individual computers.

If you move the mouse over the individual buttons in the toolbar, a tooltip with a short help text is displayed unless you have disabled tooltips. Pressing a button activates the desired feature on all displayed computers.


.. _NonGlobalFeatureActivation:

Using functions on individual computers
---------------------------------------

If you only want to activate a function on a single computer, right-click the computer in the monitor view and select the desired function from the context menu. The entries in the context menu are displayed dynamically depending on the active functions.

.. image:: images/ContextMenu.png
   :alt: Context menu of a computer listing all features from "Monitoring" to "Screenshot"
   :scale: 75 %
   :align: center

You can also select multiple computers in the monitor view by drawing a selection rectangle with the mouse that includes all desired computers:

.. image:: images/select-computers.png
   :alt: Monitor view in which two of four computers are selected by dragging a selection rectangle with the mouse
   :scale: 75 %
   :align: center

Alternatively, you can press the :kbd:`Ctrl` key and add computers individually to the selection via mouse click.

.. note:: Your administrator can additionally enable a confirmation dialog for potentially unsafe actions such as rebooting or powering down computers or logging off users. In this case you have to confirm these actions before they are executed. See the administrator manual (:ref:`RefMaster`) for details.


Monitoring mode
---------------

.. index:: Monitoring mode, Monitoring, Observation, Computer overview

By default Veyon is running in monitoring mode. In this mode you have an overview of all computers and see their screen contents in thumbnails. The screen content is updated almost in real time, so you can monitor all activity at the selected locations.

As long as there is no connection to a computer, a computer icon is displayed instead of the screen content. After the program has been started, the icon is initially colored gray. As soon as the program detects that the computer is unreachable or access is denied, the icon changes accordingly and a status message is shown in the tooltip of the computer.

Some of the features described in the next sections switch the remote computers to a different mode. You can exit the respective mode by activating monitoring mode again.

.. note:: Starting with Veyon 4.11.3, your administrator can configure the monitoring view to display the screen contents blurred or not at all (only computer icons). Remote view and remote control are not affected by this setting.

.. image:: images/FeatureMonitoringMode.png
   :alt: Toolbar button "Monitoring"
   :align: center

.. index:: Connection security, Encryption, Security problem

.. _ConnectionSecurityIndicator:

Connection security
~~~~~~~~~~~~~~~~~~~

Starting with Veyon 4.12 the connections to the computers are encrypted. A small symbol in the upper right corner of each computer shows whether Veyon could verify that it is really connected to this computer. The tooltip of the computer shows the state in words:

|tls-verified| *encrypted, identity verified*
    Everything is fine.

|tls-unverified| *encrypted, identity not verified* / *encrypted with a temporary key, identity not verifiable*
    The connection is encrypted, but your administrator hasn't set up the connection security for this computer yet. All features can be used, :guilabel:`Log in` may be unavailable.

|tls-unencrypted| *unencrypted*
    The connection isn't encrypted because your administrator configured it that way.

If there is a problem, the computer shows a red symbol and its tooltip shows a message:

|tls-no-tls| *Password not sent: identity of this computer not verified*
    Veyon didn't send your password to this computer for your protection. Please contact your administrator.

|tls-no-tls| *No encrypted connection – update Veyon on this computer to 4.12*
    An older version of Veyon is installed on this computer. It can be used again as soon as your administrator has updated it.

|tls-problem| *Security problem – please contact your administrator*
    Veyon couldn't verify that it is connected to the right computer, so it doesn't connect. Please tell your administrator which computer is affected and the code shown in the tooltip. There is nothing you can or should do yourself.

The status bar shows how many computers are affected, e.g. *3 computer(s) without verified identity, 1 without encryption support*. Clicking this entry shows only these computers.

.. |tls-verified| image:: images/TlsIconVerified.png
   :alt: lock with green check mark
.. |tls-unverified| image:: images/TlsIconUnverified.png
   :alt: lock with blue question mark
.. |tls-unencrypted| image:: images/TlsIconUnencrypted.png
   :alt: open orange lock
.. |tls-no-tls| image:: images/TlsIconNoTls.png
   :alt: red lock with cross
.. |tls-problem| image:: images/TlsIconProblem.png
   :alt: red lock with exclamation mark


.. _IdentifyUsers:

Identify users
--------------

.. index:: Identify users, Guest session, Guest user, Exam account

In some environments, e.g. for exams, students log in with anonymous guest accounts. If your administrator has configured the identification of users in guest sessions, the users in such sessions are asked to enter their names (:guilabel:`Please enter your name:`) and the entered names are displayed in the monitoring view instead of the guest account name. Starting with Veyon 4.11.5 the entered name is kept until the user session ends or the Veyon Server is restarted, so users are not asked again when Veyon Master is restarted or reconnects.

Starting with Veyon 4.11.5 the toolbar and the context menu additionally contain the :guilabel:`Identify users` button. Click it to ask the users in guest sessions on all displayed or the selected computers to enter their names again, e.g. if a name has been entered incorrectly. The button is only available if the identification of users in guest sessions has been configured. See the description of the :guilabel:`Identify users in guest sessions` setting in the administrator manual (:ref:`RefMaster`) for details.


.. _DemoMode:

Demonstration mode
------------------

.. index:: Demonstration mode, Fullscreen demo, Window demo, Demo mode, Demonstration, Presentation, Screen broadcast

You can use the demonstration mode (demo mode) to start a presentation. In this mode, the content of your or a student's screen is broadcasted to all computers and displayed in real time. You can choose between a full screen and a window demo.

During a full screen demo your screen content will be displayed in full screen on the remote computers. Logged-in users cannot use their computers for other tasks in this mode because all input devices are locked. In this way you will gain the full attention of your students.

By contrast, a window demo allows users to switch between the demo window and their own applications. For example, course participants can arrange the windows side by side and try out the demonstrated steps themselves in parallel. The input devices are therefore not locked in this mode.

In order to start a demonstration, you have to open the demo menu by pressing the :guilabel:`Demo`:

.. image:: images/DemoMenu.png
   :alt: Menu of the "Demo" button with entries for sharing your own screen or the screen of the selected user, each in fullscreen mode or in a window
   :align: center

Now click the desired item in the menu:

Share your own screen in fullscreen mode
    Your screen is displayed in full screen mode on all computers while the input devices of the users are locked.

Share your own screen in a window
    Your screen is displayed in a window on all computers. The users are able to switch to other windows as needed.

Share selected user's screen in fullscreen mode
    The screen of the selected computer is displayed in full screen mode on all other computers while the input devices of the users are locked.

Share selected user's screen in a window
    The screen of the selected computer is displayed in a window on all other computers.

If you want to share a student's screen, make sure to select exactly one computer in the monitoring view before so the program knows which screen to broadcast. Your own computer is never locked when you share a user's screen.

In case your computer is equipped with multiple screens, you can choose to only broadcast one of the screens. To do this, click the corresponding screen item in the demo menu before sharing your screen. The item :guilabel:`All screens` broadcasts all screens again.

.. note:: Starting with Veyon 4.12 the demonstration is encrypted. Computers with an older version of Veyon can't take part. If the shared screen belongs to such a computer, the message *Demo not possible: … does not support encrypted connections. Please update Veyon on that computer to 4.12.* is displayed.

If you want to leave the demonstration mode again, simply press the button again or click on the :guilabel:`Monitoring` button to switch back to monitoring mode globally. The context menu can also be used to stop the demonstration mode on individual computers.


Lock screens
------------

.. index:: Screen lock, Lock screen, Lock computers, Lock input devices

Another way to draw students' attention is to use the screen lock feature. As during a full-screen demonstration, all input devices on the students' computers are locked. The computers can then no longer be used by the students. In addition, a lock symbol is displayed to prevent distractions caused by open applications.

Press the :guilabel:`Lock` button to lock all displayed computers:

.. image:: images/FeatureScreenLock.png
   :alt: Toolbar button "Lock"
   :align: center

If you want to unlock the screens, simply press the button again or click the :guilabel:`Monitoring` button to switch back to monitoring mode globally.

If only individual computers are to be locked, you can select them as described in section :ref:`NonGlobalFeatureActivation` and select the screen lock feature in the context menu. The screen lock can then be deactivated either by selecting :guilabel:`Unlock` or switching back to :guilabel:`Monitoring` mode. The screen lock can also be activated globally at first and later deactivated for individual computers via the context menu.

.. note:: Starting with Veyon 4.11, your own computer is not locked, even if it is displayed in the monitoring view.

.. note:: Due to security restrictions of most operating systems, the lock screen can not be displayed if no user is logged on. The input devices are still locked, so that no user logon is possible.


Remote access
-------------

.. index:: Remote access, Remote control, Remote view

The feature group *remote access* consists of two very similar features :guilabel:`Remote view` and :guilabel:`Remote control`. In both access modes, the screen of a remote computer is displayed in full size in a separate window. In contrast to the monitoring mode in the main window, you can watch the activities on a computer in detail or intervene yourself.

The features can be activated in different ways. Depending on the system configuration, one of the two features is usually started by double-clicking on a computer. Alternatively, you can click the right mouse button to open the context menu and select the desired feature.

The :guilabel:`Remote view` and :guilabel:`Remote control` buttons in the toolbar open a remote access window for each selected computer:

.. image:: images/FeatureRemoteAccess.png
   :alt: Toolbar buttons "Remote view" and "Remote control"
   :align: center

If you want to access a computer that does not appear in the monitor view, make sure that no computer is selected and press one of these buttons. A dialog is opened and asks for the hostname or IP address of the computer to access:

.. image:: images/RemoteAccessHostDialog.png
   :alt: Dialog "Remote access" with an input field for the hostname or IP address of the computer to access
   :scale: 75 %
   :align: center

Afterwards a new window opens with the remote access view:

.. image:: images/RemoteAccessWindow.png
   :alt: Remote access window with a toolbar containing the buttons "Send shortcut", "View only", "Screenshot", "Fullscreen" and "Exit"
   :scale: 75 %
   :align: center

The remote screen is then displayed within a few seconds and updated in real time. At the top of the window you will see a toolbar with buttons similar to the main application. The toolbar disappears automatically a few seconds after the connection is established. You can show it again at any time by moving the mouse pointer to the top of the screen.

You can also change the access mode at any time during a running remote access session. All you need to do is click on the :guilabel:`Remote control` or :guilabel:`View only` button. The button does not show the current access mode, but the access mode that is changed when pressed.

As soon as you have entered the :guilabel:`Remote control` mode, your keystrokes, mouse movements and clicks are transmitted to the remote computer so that you can operate it as usual. However, depending on the operating system, certain special keys or key shortcuts such as :kbd:`Ctrl+Alt+Del` cannot be used directly. If you want to use these shortcuts, you can use the button :guilabel:`Send shortcut`.  Clicking this button opens a menu where you can select the desired shortcut:

.. image:: images/RemoteAccessShortcutsMenu.png
   :alt: Menu of the "Send shortcut" button listing key combinations such as Ctrl+Alt+Del and Alt+Tab
   :align: center

If the menu was opened accidentally, it can also be closed again without triggering an action by clicking the button again or pressing the :kbd:`Esc` key.

If you want to switch to fullscreen mode, you can use the :guilabel:`Fullscreen` button. In full screen mode, the button label changes to :guilabel:`Window`. You can easily switch back to window mode by clicking on it again.

If the remote computer is equipped with multiple screens, the :guilabel:`Select screen` button is displayed. It opens a menu where you can choose to display only one of the screens or :guilabel:`All screens`.

The :guilabel:`Screenshot` function captures the current screen content and saves it to a file that can be displayed later. More information regarding screenshots can be found in sections :ref:`Screenshots panel <ScreenshotsPanel>` and :ref:`Screenshots <FeatureScreenshot>`.

With the button :guilabel:`Exit` the remote access window is closed.

As long as a remote access window is open, the clipboard contents (text and images) are exchanged between your computer and the remote computer, so you can copy and paste between both computers. Your administrator can disable this clipboard synchronization.

.. note:: If remote control has been disabled by your administrator, only the remote view is available.


Power on, restart and shutdown computers
----------------------------------------

.. index:: Power on, Turn on, Switch on, Power down, Shutdown, Turn off, Restart, Reboot, WoL, Wake-on-LAN

The features :guilabel:`Power on`, :guilabel:`Reboot` and :guilabel:`Power down` are helpful both for administrative purposes and for the preparation and follow-up of courses and exams. Using these functions, you can remotely power on, restart, or shut down computers. The corresponding buttons can be found in the toolbar:

.. image:: images/FeaturePowerControl.png
   :alt: Toolbar buttons "Power on", "Reboot" and "Power down"
   :align: center

Click the appropriate button to power on, restart, or shut down all displayed computers. If you want to use a feature for individual computers only, you can select the respective computers and select the desired item in the context menu.

Veyon 4.2 and newer provide additional power down options. These options can be selected from a menu which opens when clicking the :guilabel:`Power down` button:

.. image:: images/PowerDownOptions.png
   :alt: Menu of the "Power down" button with the entries "Power down now", "Install updates and power down", "Power down after user confirmation" and "Power down after timeout"
   :align: center

The following actions are available:

Power down now
    The computers will be powered down immediately without further confirmation dialogs.

Install updates and power down
    If supported by the operating system all available system updates will be installed during the shut down process. If no updates are available the respective computer will be powered down immediately.

Power down after user confirmation
    With this option each logged on user will be asked whether to shut down the respective computer. If no user is logged on a particular computer, it will be powered down immediately.

Power down after timeout
    Selecting this option opens a dialog window where you can set a time after which the computers will be powered down:
    
    .. image:: images/PowerDownTimeInputDialog.png
       :alt: Dialog "Power down" with input fields for the timeout in minutes and seconds
       :align: center
    
    Enter the timeout in minutes and seconds. After accepting the dialog a countdown window is displayed on all computers telling the users to save their work and close all applications.

.. attention:: Please note that, depending on the program configuration, the computers will be restarted or shut down without further confirmation dialogs. Therefore, always make sure that the logged in users have saved all open documents etc. and closed all programs if possible. This prevents unwanted data loss.

.. note:: Depending on the configuration of the network and the system settings of the individual computers, powering on only works under certain technical conditions. At the same time, there is no access permission check when you power on, so you may be able to power on computers in other rooms or locations. For this reason, pay attention to the selected computers when using this feature.


Log in users
-------------

.. index:: Log in, Login, Logon, Log on

The :guilabel:`Log in` feature allows logging in a particular user on all computers remotely. A corresponding button in the toolbar is available for this purpose:

.. image:: images/FeatureUserLogin.png
   :alt: Toolbar button "Log in"
   :align: center

After pressing the button, a dialog window opens in which you can enter the username and password to log in:

.. image:: images/UserLoginDialog.png
   :alt: Dialog "User login" with fields for username and password
   :align: center

Click on :guilabel:`OK` to log in the specified user.

If you want to use this feature for individual computers only, you can select the respective computers and select the desired item in the context menu.

.. note:: This feature is only activated on computers on which no user is logged in. To ensure a consistent state on all computers consider using the :ref:`LogOffUsers` feature beforehand.

.. note:: Starting with Veyon 4.12 the password is only sent over encrypted connections and, once your administrator has set up connection security, only to computers whose identity Veyon could verify (see :ref:`ConnectionSecurityIndicator`). For other computers the feature is unavailable; the tooltip names the reason, e.g. *Computer does not support encrypted connections* or *Computer has no host key (temporary key)*.

.. hint:: A typical use case for this feature can be to prepare a course by logging in all computers and start programs or open websites in advance.


.. _LogOffUsers:

Log off users
-------------

.. index:: Log off, Log out, User log out, Log off users, End of lesson

The :guilabel:`Log off` feature complements the possibilities described in the previous section to control basic computer states. A corresponding button in the toolbar is available for this purpose:

.. image:: images/FeatureUserLogoff.png
   :alt: Toolbar button "Log off"
   :align: center

Activate this button to log off all users from all displayed computers. If you want to use this feature for individual computers only, you can select the respective computers and select the desired item in the context menu.

.. hint:: A typical use case for this feature can be to end a course for all participants at the same time.

.. attention:: Please note that the logged on users – depending on the program configuration – are logged off without further confirmation dialogs. Therefore, always make sure that the logged on users have saved all open documents etc. and closed all programs if possible. This prevents unwanted data loss.


Send text message
-----------------

.. index:: Text message, Message, Message window

Another possibility for user interaction is to send a text message to individual or all course participants. The text message is displayed on the computers in the form of a message window. The :guilabel:`Text message` button is available for this purpose:

.. image:: images/FeatureTextMessage.png
   :alt: Toolbar button "Text message"
   :align: center

After pressing the button, a dialog window opens in which you can enter the message to be displayed:

.. image:: images/TextMessageDialog.png
   :alt: Dialog "Send text message" with a text field for the message
   :align: center

Starting with Veyon 4.11.1, the dialog additionally contains the :guilabel:`Title:` field for the title of the message window. It is prefilled with "Message from" and your name. If you clear the field, the title "Message from teacher" is used.

Click on :guilabel:`OK` to send the entered message.

.. note:: Starting with Veyon 4.11.6, formatted text is reduced to basic formatting on the receiving computers and only links to websites (``http``/``https``) and e-mail addresses are kept.

If you want to use this feature for individual computers only, you can select the respective computers and select the desired item in the context menu.


Start application
-----------------

.. index:: Run program, Start program, Start application, Execute programm, Commands, Open document

If a specific program is to be started on all computers, you can use the :guilabel:`Start application` feature in the toolbar. For this purpose, click on the button shown:

.. image:: images/FeatureRunProgram.png
   :alt: Toolbar button "Run program"
   :align: center

Depending on whether you added custom programs before or programs have been predefined by the administrator, a popup menu or a dialog window opens. In the former case all available programs are listed in the menu:

.. image:: images/RunProgramMenu.png
   :alt: Menu of the "Run program" button with predefined programs and the entry "Custom program"
   :align: center

Click the desired item to start the respective program on all computers. Alternatively click the last item :guilabel:`Custom application` to run a program that is not listed. This will open a new dialog window. In this dialog you can enter the name of the program to run. Multiple programs can be entered on separate lines:

.. image:: images/RunProgramDialog.png
   :alt: Dialog "Run programs" with a text field for the programs to run, the checkbox "Remember and add to program menu" and the field "Name"
   :align: center

If you want to use the program again later, check :guilabel:`Remember and add to application menu` and enter a name for the menu item in the :guilabel:`Name:` field.

Confirm this dialog with :guilabel:`OK` to run the program. Please note, that a program often is not located in the program path environment so that you have to specify the complete path to the program, e.g. ``"C:\Program Files\VideoLAN\VLC\vlc.exe"``.

.. note:: To remove a previously added custom program, move the mouse over the according item and press the :kbd:`Del` key.

.. hint:: You can pass an argument to most programs with the name of a file that you want it to open automatically. For example, if you want to play a video on all computers, add the path to the video file separated by a space, e.g. ``"C:\Program Files\VideoLAN\VLC\vlc.exe" X:\Videos\Example.mp4``.

.. attention:: In case the program path or file name contains spaces, you always have to enclose the complete path and file name in quotation marks. Otherwise parts of the input will be interpreted as parameters. Example: ``"C:\Program Files\LibreOffice 5\program\swriter.exe"``.

Open website
------------

.. index:: Open website, Website, Open browser, Browser, URL, Web address

If you want all students to open a specific website, you can automatically let that website open on all computers. Use the :guilabel:`Open website` button to do so:

.. image:: images/FeatureOpenWebsite.png
   :alt: Toolbar button "Open website"
   :align: center

Depending on whether you added custom websites before or websites have been predefined by the administrator, a popup menu or a dialog window opens. In the former case all available websites are listed in the menu:

.. image:: images/OpenWebsiteMenu.png
   :alt: Menu of the "Open website" button with predefined websites and the entry "Custom website"
   :align: center

Click the desired item to open the respective website on all computers. Alternatively click the last item :guilabel:`Custom website` to open a website that is not listed. This will open a new dialog window. In this dialog you can enter the address of the website to open:

.. image:: images/OpenWebsiteDialog.png
   :alt: Dialog "Open website" with a field for the URL, the checkbox "Remember and add to website menu" and the field "Name"
   :align: center

If you want to open the website again later, check :guilabel:`Remember and add to website menu` and enter a name for the menu item in the :guilabel:`Name:` field.

Confirm this dialog with :guilabel:`OK` to open the website.

.. note:: To remove a previously added custom website, move the mouse over the according item and press the :kbd:`Del` key.

File transfer
-------------

.. index:: Files, File transfer, Transfer files, Distribute files, Send files, Open files, Destination folder

Veyon offers two file transfer features: :guilabel:`Distribute` transfers files from your computer to all students and :guilabel:`Collect` (available since Veyon 4.10) collects files from the students' computers to your computer.

Distribute files
~~~~~~~~~~~~~~~~

Using the :guilabel:`Distribute` feature you can easily transfer files to all students and optionally open the transferred files afterwards. First click the :guilabel:`Distribute` button to open a file dialog which allows you to select the files to transfer:

.. image:: images/FeatureFileTransfer.png
   :alt: Toolbar button "File transfer"
   :align: center

After selecting the desired files the actual file transfer dialog opens:

.. image:: images/FileTransferDialogStart.png
   :alt: Dialog "File transfer" with the transfer options and the list of files before the transfer is started
   :align: center

In this dialog further options can be chosen before starting the file transfer. Per default the files only will be transferred to the destination directory configured by your administrator (usually the user's home or profile directory) without overwriting existing files.

Destination directory on remote computers
    Starting with Veyon 4.11, you can enter a different destination directory for this transfer. Relative paths such as ``Desktop/`` refer to the user's home directory, absolute paths such as ``C:\TMP`` or ``/tmp/`` can be used as well. Leave the field empty to use the configured directory. Your administrator can configure the student computers to ignore this setting.

Overwrite existing files
    Enable this option to overwrite possibly existing files. This can be useful to replace an old version of a file or document with a new one.

Transfer only
    In this mode, only files are transferred without further actions being performed. Use this mode to silently distribute teaching material in advance without disturbing the students.

Transfer and open file(s) with associated program
    In this mode, the transferred files will be opened with the corresponding program which is associated with the respective file type. For example, text documents will be opened with the installed word processor program. Use this mode to make students work with the provided materials immediately.

Transfer and open destination folder
    If you intend to transfer many files at once, opening all of them automatically is not a good choice in most cases. Instead, the destination folder can be opened in a file manager window where students can view the transferred files and open the desired ones themselves.

After choosing the desired options click the :guilabel:`Start` button to start the file transfer. Depending on the size of the files and the number of computers this may take a while. A progress bar with the total progress is shown at the bottom of the dialog. After the transfers have been completed, you can click the :guilabel:`Close` button to finish:

.. image:: images/FileTransferDialogFinished.png
   :alt: Dialog "File transfer" after the transfer has finished: all files are checked and the progress bar shows 100 %
   :align: center

.. _CollectFiles:

Collect files
~~~~~~~~~~~~~

.. index:: Collect files, Collecting files, Exam, Hand in

Using the :guilabel:`Collect` feature you can collect files from the computers of your students, e.g. at the end of an exam. Files are only collected from computers on which a user is logged on. After clicking the :guilabel:`Collect` button, a dialog opens. Starting with Veyon 4.11, the following settings can be adjusted there before starting:

Source directory on remote computers
    The directory on the student computers from which files are collected. Relative paths such as ``Documents/`` refer to the user's home directory, absolute paths can be used as well. Leave the field empty to use the directory configured by your administrator (by default the user's documents directory).

File pattern
    Only collect files matching the specified pattern, e.g. ``*.docx;*.pdf``. Leave the field empty to collect all files. Your administrator can additionally exclude files from being collected (by default shortcuts).

Subfolder handling
    Choose between :guilabel:`Files in source directory only` and :guilabel:`Files in source directory and subdirectories`. :guilabel:`Default` uses the setting configured by your administrator (by default without subdirectories).

Local destination directory
    The directory on your computer where the collected files are stored. Use the button next to the field to select a different directory. Depending on the configuration, the files of each student are stored in a separate subdirectory (by default named after the user's login name) and you may be asked to enter a name for the collection or a subdirectory based on the current date and time is created.

Click the :guilabel:`Start` button to start collecting. The :guilabel:`Collected files` list shows the progress and the number of files for each computer, and :guilabel:`Overall progress` shows the total progress. If a file to be collected is still opened in an application on a student computer, the user is asked to save the changes and close the application so that the file can be collected.

After collecting has finished, you can open the destination directory with the :guilabel:`Open output directory` button. Starting with Veyon 4.11.5, files that could not be collected are marked in the list and a warning shows how many files are affected. The reason is shown as tooltip when moving the mouse over the respective file.

.. note:: Most settings of the file transfer features, such as the default directories, are configured by your administrator. Settings regarding the student computers (e.g. the configured destination or source directory) are evaluated on these computers.


.. _FeatureScreenshot:

Screenshot
----------

.. index:: Screenshot, Snapshot

Veyon allows you to save the current screen content of single or all computers in image files. By clicking the button :guilabel:`Screenshot` you trigger the feature for all displayed computers:

.. image:: images/FeatureScreenshot.png
   :alt: Toolbar button "Screenshot"
   :align: center

If you want to use this feature for individual computers only, you can select the respective computers and select the item :guilabel:`Screenshot` from the context menu.

You will then receive an information message about how many screenshots have been taken. You can now view the images in the :ref:`screenshots panel <ScreenshotsPanel>` and delete them if necessary.
