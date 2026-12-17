.. _PlatformNotes:

Platform specific notes
=======================

This chapter contains notes on platform-specific configuration options and pecularities.

.. _PlatformWindows:

Windows
-------

General
+++++++

.. index:: SAS generation, Secure Attention Sequence, Ctrl+Alt+Del

Enable SAS generation by software (Ctrl+Alt+Del)
    On Windows per default it's impossible for applications to generate the *Secure Attention Sequence* (Ctrl+Alt+Del) in order to simulate the press of these keys. When enabling this option a policy is written to the Windows registry which changes this behavior. It is recommended to leave this option enabled in order to be able to send :kbd:`Ctrl+Alt+Del` when remote controlling a computer. Otherwise it may be impossible to unlock a remotely controlled computer or logging on a user since in most cases the shortcut :kbd:`Ctrl+Alt+Del` has to be issued first.

    **Default:** *enabled*

Handling of interfering windows
    Applications (or dedicated tools) may sometimes interfere with the Veyon screen capture mechanisms, either unintentionally or intentionally. This manifests itself in Veyon displaying a black screen, even though the user can see and use the desktop interface normally. In this case, Veyon can either correct the properties of the window causing the problem, terminate the associated process, or log the user out. The appropriate action can be selected depending on the desired behavior:

    * :guilabel:`None`: interfering windows are not handled.
    * :guilabel:`Fix window attributes`: the properties of the window causing the problem are corrected.
    * :guilabel:`Terminate related process`: the process the interfering window belongs to is terminated.
    * :guilabel:`Close session`: the user is logged out.

    The setting is stored in the configuration key ``Windows/InterferingWindowsHandling``. A handling configured with older versions of Veyon (key ``Windows/InterferingWindowHandling``) is not taken over, so it has to be configured again after upgrading.

    **Default:** *None*

.. index:: User authentication, Authentication mechanism

User authentication
+++++++++++++++++++

Veyon implements two different mechanisms to authenticate a user (i.e. verify its username and password) on Windows when using :ref:`logon authentication <ConfLogonAuthentication>`. The default mechanism has been used successfully for many years. It is based on the `Security Support Provider Interface <https://en.wikipedia.org/wiki/Security_Support_Provider_Interface>`_ and works in almost every environment. To verify that the mechanism works properly in your environment you can change the :ref:`authentication method <RefAuthentication>` to :guilabel:`Logon authentication` and click the :guilabel:`Test` button.

Use alternative user authentication mechanism
    In case the default mechanism is not working in your environment you can try to use an alternative fallback mechanism. This mechanism utilizes a high level function in the operating system which performs a network user logon internally to verify the user credentials. This logon process can be slower than the simple authentication performed by the default mechanism. It should therefore only be used as a last resort.

    **Default:** *disabled*

User login
++++++++++

In general when using the user log in feature make sure to enable the *Interactive logon: Do not display last user name* group policy. This makes Windows ask for both a username and a password in the logon screen which is required for the log in feature to work properly. See `How To Prevent the Name of the Last Logged-On User from Being Displayed in the Log On to Windows Dialog Box <https://support.microsoft.com/en-gb/help/324740/how-to-prevent-the-name-of-the-last-logged-on-user-from-being-displayed>`_ and `How to make Windows 10 ask for user name and password during log on <https://winaero.com/blog/how-to-make-windows-10-ask-for-user-name-and-password-during-log-on/>`_ for details. Also a logon message (legal notice) blocks the automated logon procedure unless the option :guilabel:`Confirm legal notice (message displayed before user logs in)` is enabled. Therefore either enable this option or make sure to disable the *Interactive logon: Message title for users attempting to log on* and *Interactive logon: Message text for users attempting to log on* policies. See `How to configure Windows Server 2003 to display a message when users log on <https://support.microsoft.com/en-us/help/310430/how-to-configure-windows-server-2003-to-display-a-message-when-users-l>`_ for details.

Some advanced settings control the timing when simulating key presses to remotely logging in users.

Input start delay
	This value specifies the number of milliseconds to wait between issuing Ctrl+Alt+Del and sending the first character of the username. This value can be increased on slow computers to ensure that the username input field is ready.

	**Default:** *1000 ms*

Simulated key presses interval
	This value specifies the number of milliseconds to wait between the individual simulated key presses. Increase this value if you encounter logon failures caused by missing characters or improperly switched input fields.

	**Default:** *10 ms*

Confirm legal notice (message displayed before user logs in)
	If a logon message (legal notice) is configured via group policy, enable this option. The message is then confirmed automatically by simulating the :kbd:`Return` key after the input start delay before the username is entered.

	**Default:** *disabled*

Screen lock
+++++++++++

The screen lock feature per default disables all input devices and hides parts of the operating system user interface. This behaviour can be changed for cases where parts of the operating system user interface no longer function properly after a computer is unlocked.

Hide taskbar
    This option defines whether the taskbar and the start button should be disabled and hidden by the screen lock feature.

    **Default:** *enabled*

Hide start menu
    This option defines whether the start menu should be disabled and hidden by the screen lock feature.

    **Default:** *enabled*

Hide desktop
    This option defines whether the desktop should be disabled and hidden by the screen lock feature.

    **Default:** *enabled*

Use custom power scheme with disabled power and sleep buttons
    If this option is enabled, a custom power scheme in which the power and sleep buttons have no function is activated while the screen is locked. The original power scheme is restored when the screen is unlocked.

    **Default:** *enabled*

Use input device interception driver
    This option defines whether the Interception driver should be used. This driver is used by the screen lock feature to block special key sequences such as :kbd:`Ctrl+Alt+Del` at the driver level. The Interception driver may cause troubles with RDP sessions and should therefore be disabled and uninstalled when using Veyon in remote desktop environments. In this case, consider not installing the driver at all during the installation of Veyon by either unchecking the Interception driver option or passing the ``/NoInterception`` option to the installer in silent mode. If the driver is already installed, uninstallation is only possible after disabling this option and rebooting the computer. The driver can then be uninstalled using the :file:`uninstall.bat` script in the :file:`interception` subdirectory in Veyon's installation directory.

    **Default:** *enabled*

Disable touchpads and touchscreens
    This option defines whether touchpads and touchscreens should be disabled while the screen is locked.

    **Default:** *enabled*

Disable keyboard devices
    Starting with Veyon 4.10.3 the screen lock feature can additionally disable all keyboard devices of the computer while the screen is locked. The devices are enabled again when the screen is unlocked.

    **Default:** *disabled*

Disable mouse devices
    Starting with Veyon 4.10.3 the screen lock feature can additionally disable all mouse devices of the computer while the screen is locked. The devices are enabled again when the screen is unlocked.

    **Default:** *disabled*

.. _UltraVNCServerSettings:

UltraVNC server settings
++++++++++++++++++++++++

Veyon uses a lightweight version of UltraVNC as a builtin VNC server on Windows. While the Veyon Server manages most UltraVNC settings on its own a few performance and system integration related settings can be changed manually. In general you should not need to change the default values unless you encounter problems while accessing or controlling remote computers.

Maximum CPU usage
    This value limits the CPU usage (in percent) of the VNC server when scanning the screen for changes. Lower values reduce the CPU load on the client computer at the cost of slower screen updates.

    **Default:** *100 %*

Enable capturing of layered (semi-transparent) windows
    When using the traditional screen mirroring driver (i.e. Windows 7 is used or Desktop Duplication Engine is disabled) the VNC server can't capture semi-transparent windows. This can result in large parts of the screen not being captured if the Windows Aero theme is used. To circumvent this issue capturing of semi-transparent windows is enabled per default. Besides potentially lower performance this can also make the mouse cursor flicker on client computers.

    **Default:** *enabled*

Enable multi monitor support
    This option says whether to capture only the first of all monitors. On client computers it usually is desirable to see all monitors. On master computers this option can be disabled in order to broadcast only the contents of the first screen in demo mode. This way the teacher does not have to share its whole desktop. Broadcasting less screen data also improves performance.

    **Default:** *enabled*

Enable Desktop Duplication Engine on Windows 8 and newer
    When this option is enabled UltraVNC uses the new Desktop Duplication Engine on Windows 8 and newer. This engine is a new driver backend for capturing screen data and provides much better performance compared to the traditional screen mirroring driver. Additionally it also captures windows with DirectX-rendered content, e.g. allowing to view and control DirectX-based CAD applications remotely.

    **Default:** *enabled*

Poll full screen (leave this enabled per default)
    If no suitable driver for capturing screen data is found this determines whether to scan the whole screen for changed pixels. Otherwise only the foreground window is scanned which can reduce CPU load. It should only be disabled as a last resort if CPU load is an issue.

    **Default:** *enabled*

Low accuracy (turbo mode)
    Enabling this option will make the VNC server use a scan raster to detect changed screen areas which need to be sent to the viewer. As changes of individual pixels might only be detected every 4th scan pass, partial updates can be delayed by a few hundred milliseconds in some cases. At the same time this option greatly improves performance and reduces the CPU load caused by the VNC server.

    **Default:** *enabled*

.. _PlatformWindowsFiles:

Files and directories
+++++++++++++++++++++

.. index:: ProgramData, Secret store (Windows), Log files (Windows)

Starting with Veyon 4.12 Veyon keeps its machine-wide data below :file:`%ProgramData%\\Veyon`:

* :file:`secrets`: the secret store (host key, CA key, directory credentials, enrollment token). Only SYSTEM and administrators have access, the content is additionally encrypted with DPAPI for the computer. If a directory of this name was created by somebody else and already contains files, the Veyon Service refuses to use it and writes a message to the Windows event log. Check the content and move or delete the directory, then start the Veyon Service again.
* :file:`tls`: the host certificate (:file:`host-cert.pem`) and the enrollment state (:file:`enrollment.json`).
* :file:`logs`: log files of the Veyon Service, the Veyon Server and other programs running with administrator privileges (see :ref:`RefLogFileDirectory`).

The installer excludes the Veyon Service, the Veyon Server, the feature workers and the Veyon Configurator from full memory dumps of Windows Error Reporting, since these could contain keys or passwords.

.. _PlatformLinux:

Linux
-----

User authentication
+++++++++++++++++++

In order to authenticate a user (i.e. verify its username and password) on Linux the Veyon Authentication helper (``veyon-auth-helper``) is used. This small program actually performs the user authentication via `Linux PAM <https://en.wikipedia.org/wiki/Linux_PAM>`_. In almost every Linux installation several PAM services are configured and usually managed by Linux distribution specific tools. Veyon uses the PAM service ``login`` per default, i.e. authentication is performed through the modules configured in ``/etc/pam.d/login`` (Veyon 4.0/4.1 used ``/etc/pam.d/su``).

Up to Veyon 4.11.4 the Veyon Server launched the authentication helper as a setuid program. Starting with Veyon 4.11.5 the Veyon Server asks the Veyon Service via D-Bus (``io.veyon.VeyonService``), which in turn calls the D-Bus-activated systemd service ``io.veyon.AuthHelper`` (:file:`veyon-auth-helper.service`). Therefore the D-Bus system bus must be available and the files for the D-Bus and systemd service shipped with Veyon must be installed. Authentication failures are logged by ``veyon-auth-helper`` to the system log (``authpriv`` facility). Starting with Veyon 4.11.6 the number of authentication attempts is limited per calling user.

Custom PAM service for user authentication
    If you want to use a dedicated PAM service configuration to authenticate Veyon users you can enter a custom PAM service name here. A simple identifier such as ``veyon`` should be used. If for example set to ``veyon``, the Veyon Authentication helper will use the PAM service ``veyon``, i.e. configuration is taken from the file ``/etc/pam.d/veyon``. Please make sure to provide the PAM service configuration file before using this setting. Otherwise authentication will always fail.

    To verify that the custom PAM service is set up properly you can change the :ref:`authentication method <RefAuthentication>` to :guilabel:`Logon authentication` and click the :guilabel:`Test` button.

User sessions
+++++++++++++

Minimum session lifetime before server start
    This setting specifies the amount of seconds to wait before starting a Veyon Server instance in a new session. Increase this value if you encounter issues with improperly initialized Veyon Server instances or the tray icon.

    **Default:** *3 s*

User login
++++++++++

Login key sequence
    If the default sequence for logging in users does not work, alternative schemes can be configured. Such a sequence should always contain the ``%username%`` and ``%password%`` placeholders and can be embraced by arbitrary characters or key symbols. All key symbols supported by ``XStringToKeysym()`` can be used while the ``XK_`` prefix should be omitted.

    **Default:** ``%username%<Tab>%password%<Return>``

Input start delay
	This value specifies the number of milliseconds to wait before sending the first character of the username. This value can be increased on slow computers to ensure that the username input field is ready.

	**Default:** *1000 ms*

Key press interval for text input
	This value specifies the number of milliseconds to wait between the individual simulated key presses when entering text in the username or password field. Increase this value if you encounter logon failures caused by missing characters.

	**Default:** *5 ms*

Key press interval to control input fields
	This value specifies the number of milliseconds to wait after simulating key presses affecting input field selection (such as :guilabel:`Tab` or :guilabel:`Return`). Increase this value if you encounter logon failures caused by improperly switched input fields.

	**Default:** *100 ms*

.. _PlatformLinuxFiles:

Files, directories and system settings
++++++++++++++++++++++++++++++++++++++

.. index:: ptrace_scope, Yama, sysctl, /run/veyon, secrets.d

Starting with Veyon 4.12 the Linux packages use the following locations:

* :file:`/etc/veyon/secrets.d`: the secret store (owner ``root``, directory mode ``0700``, file mode ``0600``). Exclude it from tools such as ``etckeeper`` and from configuration backups or encrypt these backups.
* :file:`/var/lib/veyon/tls`: the host certificate (:file:`host-cert.pem`) and the enrollment state (:file:`enrollment.json`).
* :file:`/var/log/veyon`: log files of the Veyon Service and other programs running as ``root`` (see :ref:`RefLogFileDirectory`).
* :file:`/run/veyon`: the sockets for the local communication between the Veyon Service, the Veyon Server and the feature workers (see :ref:`ArchitectureIpc`). The directory has mode ``0711``, the sockets are only accessible for their owner.

The systemd unit of the Veyon Service disables core dumps (``LimitCORE=0``). The Veyon Server and the feature workers additionally prevent other processes of the same user from reading their memory.

.. _PlatformPtraceScope:

Restricting ptrace
    In Wayland sessions the Veyon Server runs as the logged on user (see :ref:`PlatformWayland`). So that other programs of this user can't read the host key from its memory while it starts, the packages install the file :file:`/usr/lib/sysctl.d/11-veyon-ptrace.conf`, which sets ``kernel.yama.ptrace_scope = 1``. With this setting processes may only inspect their own child processes. Ubuntu uses this value by default, Debian, Fedora and Red Hat Enterprise Linux use ``0``. The setting is applied during the installation; a stricter value configured in a file sorted after it stays in effect. To use a different value, create :file:`/etc/sysctl.d/11-veyon-ptrace.conf`, which replaces the file of the package.

    If ``ptrace_scope`` is ``0``, the Veyon Service doesn't pass the host key to Veyon Servers in Wayland sessions in all cases where another program of the user could attach to the server during its start, e.g. always on systems with xdg-desktop-portal older than 1.20 (Debian 12, Red Hat Enterprise Linux 9). These servers use a temporary key: connections are still encrypted, but Veyon Master can't verify the identity of the computer, so :guilabel:`Log in` is unavailable and logon passwords are only sent as long as no trust anchor is configured (see :ref:`SecurityConnectionStates`). A temporary key is only used while incoming connections are set to :guilabel:`Optional`; with :guilabel:`Required – TLS only` these servers accept no connections at all. The log file of the Veyon Service names the reason.

.. _X11VncServerSettings:

x11vnc server settings
++++++++++++++++++++++

On Linux Veyon uses a builtin version of x11vnc (VNC server plugin :guilabel:`Builtin VNC server (x11vnc)`) in X11 sessions.

Custom x11vnc parameters
    Additional command line parameters for x11vnc can be entered here. They are passed to the builtin x11vnc server in addition to the parameters set by Veyon. This setting should only be used if problems can't be solved otherwise.

    **Default:** *empty*

Do not use X Damage extension
    The X Damage extension is used to detect changed screen areas efficiently. With some graphics drivers or desktop environments this can cause crashes or improperly updated screen areas. In this case the extension can be disabled. This however decreases overall performance and increases the CPU load.

    **Default:** *disabled*

.. index:: Wayland, PipeWire, XDG Desktop Portal

.. _PlatformWayland:

Wayland
+++++++

Starting with Veyon 4.11.0 Wayland sessions are supported through the VNC server plugin :guilabel:`Wayland VNC server (PipeWire/XDG Desktop Portal)`. Under Wayland, X11-based screen capturing (x11vnc) is not available. Instead the screen content is requested via the *RemoteDesktop* interface of the `XDG Desktop Portal <https://flatpak.github.io/xdg-desktop-portal/>`_ and received through PipeWire. Keyboard and mouse input are forwarded through the portal as well. The Veyon Server automatically uses a VNC server plugin which supports the type of the user session, i.e. x11vnc in X11 sessions and the PipeWire VNC server in Wayland sessions.

In Wayland sessions the Veyon Server runs as the logged on user, because the portal only accepts requests from processes of this user. Starting with Veyon 4.12 the following applies:

* On systems with xdg-desktop-portal older than 1.20 the Veyon Service starts the Veyon Server in a systemd scope of the user (``systemd-run --user --scope``), so that the portal recognizes the application ID ``io.veyon.veyon-server``. If ``systemd-run`` is not available, the server is started directly and a warning is logged; screen capturing may not work in this case.
* The Veyon Server protects its memory against other processes of the user. Since the portal refuses requests from such protected processes, the screen capturing runs in a separate process, the *Veyon Capture helper* (``veyon-capture-helper``). It is started by the Veyon Server, has no access to keys or passwords and is connected to the server through a private local socket.
* The Veyon Server only receives the host key if ``kernel.yama.ptrace_scope`` is at least ``1`` or other conditions prevent other processes of the user from attaching to it, see :ref:`PlatformPtraceScope`.

.. note:: The logged on user can still terminate the Veyon Server or the Veyon Capture helper of their own session, or replace the capture helper to show different screen content. Veyon Master then shows the computer as offline or a manipulated screen, but the user can't read keys or passwords. In X11 sessions the Veyon Server runs as ``root`` and is not affected.

The following requirements have to be met:

* PipeWire and ``xdg-desktop-portal`` with a backend that implements the RemoteDesktop portal (e.g. ``xdg-desktop-portal-kde`` or ``xdg-desktop-portal-gnome``) are installed and running in the user session.
* The screen sharing request has been approved. On first use the portal displays a dialog in the user session which asks for permission to share the screen with *Veyon Server* (application ID ``io.veyon.veyon-server``). Until the request is approved, Veyon Master only shows a black screen for this computer.

Remember the screen sharing approval across restarts
    Starting with Veyon 4.11.4 the approval can be remembered so that the dialog does not appear again after the Veyon Server or the computer has been restarted. This requires xdg-desktop-portal 1.17 or newer, e.g. GNOME 45 or newer. The approval token is stored in :file:`~/.local/state/veyon/portal-restore-token`. Any program running as the same user can read it and share the screen without asking, as it can with the permissions the portal stores itself. Starting with Veyon 4.12 this option is enabled by default; an explicitly disabled setting from an earlier version stays disabled.

    **Default:** *enabled*

On KDE Plasma 6.3 and newer the Veyon Server can be pre-authorized so that no dialog is displayed at all. For this purpose run the script :file:`/usr/share/veyon/veyon-preauth-kde.sh` once as the user whose desktop is to be accessed (not as root), for example:

.. code-block:: none

    sudo -u <USER> DBUS_SESSION_BUS_ADDRESS="unix:path=/run/user/$(id -u <USER>)/bus" /usr/share/veyon/veyon-preauth-kde.sh

GNOME does not support such a pre-authorization, so the dialog has to be confirmed manually on first use. With the option above the dialog appears only once per user.

.. note:: The PipeWire VNC server currently captures a single monitor only. With fractional scaling on GNOME the right and bottom part of the screen can't be reached with the mouse pointer during remote control due to a limitation of the portal.

.. _ExternalVncServerSettings:

External VNC server
-------------------

Instead of the builtin VNC server an already installed VNC server can be used on all platforms by selecting the VNC server plugin :guilabel:`External VNC server` (see also :ref:`RefVNCServer`). The Veyon Server then forwards all connections to this VNC server.

Port
    The port on which the external VNC server listens for connections on the local computer.

    **Default:** *5900*

Password
    The password for accessing the external VNC server.

    **Default:** *empty*
