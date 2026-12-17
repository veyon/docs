.. _ReleaseNotes:

Release notes
=============

This chapter contains information on changes in different Veyon release series. You should read them carefully before upgrading from an older version of Veyon. If not migrated properly, using newer versions of Veyon with old settings in the worst case can lead to security issues such as misbehaving access control rules.

Release notes for the individual releases can be found at the `Veyon releases page <https://github.com/veyon/veyon/releases>`_.

Upgrading configuration
-----------------------

Due to changes in Veyon and its plugins it may happen that both configuration keys and values change between the release series of Veyon. In general Veyon has builtin mechanisms to read old configuration keys and values and migrate them internally at runtime. This ensures that Veyon keeps running normally after upgrading the software only. It is still highly recommended to always upgrade the Veyon configuration stored in the system. This can be done in two ways:

1) Open Veyon Configurator and click the :guilabel:`Apply` button to save and apply the runtime-migrated configuration permanently.
2) Use the :ref:`CommandLineInterface` to upgrade the configuration through the :ref:`upgrade command of the config module <CLIConfigUpgrade>`.

If not using the second method in an automated manner on all computers, the upgraded configuration needs to be :ref:`exported to all other computers <ConfImportExport>` afterwards.

If configuration keys are renamed, the old keys are always kept for compatibility reasons allowing to switch back to a previous version more easily. There'll be a clean up mechanism in a future release which will remove all legacy configuration keys.

.. _ReleaseNotes412:

Veyon 4.12
----------

.. important:: **Veyon Master 4.12 requires Veyon 4.12 on all computers.** Veyon Master 4.12 connects to computers with encryption only and can't control computers running Veyon 4.11 or older. Upgrade all controlled computers before the teacher computers, see :ref:`UpgradeTo412`.

Overview
++++++++

Veyon 4.12 focuses on the security of the connections between the computers and of the stored credentials. The most notable changes are:

* Connection security
    - All connections between Veyon Master and the computers are encrypted with TLS 1.3 by default. Every computer creates its own host key and a self-signed certificate automatically.
    - Veyon Master verifies the identity of the computers through pinned keys or certificates of a Veyon certificate authority (CA). A CA can be set up on any computer with the wizard :guilabel:`Set up classroom trust`. Computers request their certificates automatically and renew them before they expire. See :ref:`Security`.
    - Logon passwords are only sent to computers with verified identity once connection security has been set up (:ref:`SecurityCredentialRule`). The feature :guilabel:`Log in` requires an encrypted connection and follows the same rule; it is never available for unencrypted connections or temporary keys.
    - Key file authentication is bound to the TLS connection, so a signature can't be relayed to another computer.
    - Demo mode uses encrypted connections with a key that is created for each demo.
    - Veyon Master shows the connection state of each computer on its tile, in its tooltip and in the status bar.
    - The new configuration page :guilabel:`Connection security` and the new CLI module ``tls`` (see :ref:`CLITls`) have been added.
    - The Windows installer imports a trust bundle given with the new parameter ``/TrustBundle=<FILE>`` (see :ref:`AutoInstall`). Empty values of ``/ApplyConfig`` and ``/TrustBundle`` and a Veyon CLI that can't be started are now treated as errors (exit code 1).
* Credentials and configuration
    - Passwords and keys (e.g. the LDAP bind password, the password of an external VNC server, host keys and the CA key) are stored in a secret store which only administrators can read instead of the configuration (:ref:`SecuritySecretStore`). Existing values are moved automatically.
    - ``veyon-cli config export`` and ``import`` transfer secrets only with ``--include-secrets`` and protected by a passphrase.
    - Veyon Master and other programs without administrator privileges query LDAP and other directories with credentials through the Veyon Service (:ref:`RefDirectoryAccess`).
* Service and server
    - The local communication between the Veyon Service, the Veyon Server and the feature workers uses protected local channels (Unix sockets, named pipes) instead of local network ports (:ref:`ArchitectureIpc`).
    - The Veyon Server limits connections which haven't authenticated yet and slows down repeated failed authentications (:ref:`TroubleshootingConnectionLimit`).
    - Log files of the Veyon Service and other privileged programs are written to :file:`/var/log/veyon` or :file:`%ProgramData%\\Veyon\\logs` (:ref:`RefLogFileDirectory`).
* Linux
    - In Wayland sessions the screen is captured by the new Veyon Capture helper, so that the Veyon Server can protect its memory (:ref:`PlatformWayland`). The packages set ``kernel.yama.ptrace_scope = 1`` (:ref:`PlatformPtraceScope`).
    - The screen sharing approval is remembered by default and also works with GNOME 45 or newer.
    - Logging off, rebooting and powering down users in KDE Plasma sessions uses the ``org.kde.Shutdown`` interface of current Plasma versions.
    - Debian 11 is no longer supported.
* LDAP and built-in directory
    - The DNS name of a computer can be stored in the directory (:guilabel:`Computer DNS name attribute`, :guilabel:`DNS name` column of the built-in directory). It is used to verify computers whose host address is an IP address.

Structural changes
++++++++++++++++++

* The QCA library is no longer used; all cryptographic functions use OpenSSL. Existing key files can be used unchanged.
* The platform plugins have been integrated into the Veyon core library.
* The new program ``veyon-capture-helper`` is installed on Linux. The D-Bus service file ``io.veyon.veyon-server.service`` has been removed.
* The Veyon Service listens at the enrollment port 11010 (TCP) on the computer that acts as certificate authority. On Windows a firewall exception for the Veyon Service is added automatically on this computer when the certificate authority is set up (if :guilabel:`Enable firewall exception` is enabled); on Linux the port has to be opened manually on this computer only.
* The feature manager port 11300 is no longer used.

.. _UpgradeTo412:

Upgrading to Veyon 4.12
+++++++++++++++++++++++

Compatibility
    The following table shows which combinations work during the upgrade:

    .. list-table::
       :header-rows: 1
       :widths: 25 75

       * - Veyon Master → computer
         - Result
       * - 4.12 → 4.12
         - Encrypted connection. As long as no trust anchor (pin or CA) is configured on the teacher computer, logon passwords are sent to all computers. Afterwards Veyon Master only connects to computers it can verify; computers that still present their self-signed certificate are shown with *Security problem*.
       * - 4.12 → 4.11
         - **Not possible.** The tile shows *No encrypted connection – update Veyon on this computer to 4.12*.
       * - 4.11 → 4.12
         - Works as before (unencrypted) as long as :guilabel:`Incoming connections (this computer)` is :guilabel:`Optional` (default). Logon authentication works only as long as no trust anchor is configured on the computer, :guilabel:`Log in` is refused. With :guilabel:`Required – TLS only` the computer refuses the connection.
       * - 4.11 → 4.11
         - Unchanged.

    Demo mode follows the same rules: a demo started by Veyon Master 4.12 can't include computers running 4.11.

Recommended order
    1. **Update all controlled computers first**, i.e. student computers, terminal servers, computers whose screen is shown in demo mode and all computers controlled via the WebAPI or ``veyon-cli feature``. Keep the default settings (:guilabel:`Incoming connections (this computer)`: :guilabel:`Optional`), so that Veyon Master 4.11 keeps working.
    2. **Check for computers that haven't been updated.** On a computer running Veyon 4.12 run e.g. ``veyon-cli tls pins collect --dry-run "Room 1"`` for each location. Computers shown with ``no TLS`` run Veyon older than 4.12 or have TLS disabled; ``unreachable`` computers have to be checked again later; computers shown as ``unusable`` with the detail *temporary key (the computer has no host key)* run Veyon 4.12 without a host key (see :ref:`PlatformPtraceScope` and :ref:`SecurityConnectionStates`). Switched off computers can't be found this way: use the software inventory of your software distribution as the authoritative source.
    3. **Update the teacher computers** and all systems which run Veyon Master, the WebAPI or ``veyon-cli feature``. Afterwards Veyon Master shows remaining computers with *No encrypted connection – update Veyon on this computer to 4.12* and counts them in the status bar.
    4. **Set up connection security**: pin the keys of the computers or set up a CA and distribute the trust bundle (:ref:`GettingStarted`, :ref:`Security`).
    5. **Require encryption**: once no Veyon Master 4.11 is left, set :guilabel:`Incoming connections (this computer)` to :guilabel:`Required – TLS only` on all computers, e.g. with :guilabel:`Harden (require verified TLS)…` (:ref:`SecurityHarden`). Make sure beforehand that no computer uses a temporary key: with :guilabel:`Required – TLS only` a Veyon Server without host key accepts no connections at all.

Teacher computer upgraded too early
    If a teacher computer has been upgraded before all controlled computers, Veyon Master can temporarily connect to computers running 4.11 by setting :guilabel:`Outgoing connections (Veyon Master)` to :guilabel:`Disabled` (``veyon-cli config set TLS/ClientMode Disabled``). All connections of this Veyon Master are then unencrypted as in Veyon 4.11 and :guilabel:`Log in` is unavailable. If pins or a CA certificate are configured on this teacher computer, logon passwords are not sent over these connections (*Password not sent*), and computers with a pinned key are not accessed at all (``downgrade-suspected``). Restore the default once all computers have been upgraded.

Computers that can't run Veyon 4.12
    Computers whose operating system isn't supported by Veyon 4.12 any longer (e.g. Debian 11) can only be controlled by Veyon Master 4.11 or by Veyon Master 4.12 with :guilabel:`Outgoing connections (Veyon Master)` set to :guilabel:`Disabled`. Upgrading the operating system is recommended.

Incoming connections set to Disabled
    If :guilabel:`Incoming connections (this computer)` is set to :guilabel:`Disabled` on computers, Veyon Master 4.12 can only connect to them with :guilabel:`Outgoing connections (Veyon Master)` set to :guilabel:`Disabled` as well.

Migration of passwords
    On the first start of the Veyon Service, and whenever Veyon Configurator or ``veyon-cli`` runs with administrator privileges, passwords stored in the configuration by earlier versions (e.g. ``LDAP/BindPassword``) are moved into the secret store. Before the first migration the complete configuration is saved as backup in the secret store. Configuration files, exports and group policies of earlier versions still contain these passwords in a form which can be decrypted with the public default key. Therefore:

    * change the LDAP bind password and other migrated passwords after the upgrade,
    * remove the password values from group policies, configuration templates and old exports,
    * distribute the new passwords with ``veyon-cli config export --include-secrets`` / ``import --include-secrets`` (see :ref:`LDAPCredentials`).

    Importing a configuration file with old password values replaces the stored secrets and prints a warning.

Logon authentication and Log in
    With the default rule :guilabel:`Automatic – until connection security is set up` logon passwords are sent over encrypted connections without verified identity until a trust anchor is configured. Set up connection security before relying on logon authentication. The feature :guilabel:`Log in` only works with verified connections (or encrypted connections without trust anchor), never with unencrypted connections or temporary keys.

Downgrading to Veyon 4.11
    Veyon 4.11 can't read the secret store. Before installing Veyon 4.11 again, write the backup of the configuration before the migration to a file with ``veyon-cli config export-premigration <FILE>`` and import it with ``veyon-cli config import <FILE>`` after the downgrade. Delete the file afterwards, since it contains the passwords in a readable form. Settings changed after the upgrade are not included.

Log files
    The log files of the Veyon Service and the Veyon Server are written to new locations (:ref:`RefLogFileDirectory`). Old log files in :file:`/tmp`, :file:`C:\\Windows\\SystemTemp` or :file:`C:\\Windows\\Temp` can be deleted.

Add-ons
    As before, add-ons have to be updated together with Veyon. The Entra ID connector stores its client secret and certificate key in the secret store as well (:ref:`EntraIdConnector`).

Configuration changes
+++++++++++++++++++++

No configuration keys have been renamed in Veyon 4.12. The following configuration keys have been added; all of them are described in section :ref:`RefConnectionSecurity` and :ref:`RefDirectoryAccess`:

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Key
    - Default

  * - ``TLS/ServerMode``
    - ``Optional``

  * - ``TLS/ClientMode``
    - ``Prefer``

  * - ``TLS/AllowCredentialsOverUnverifiedChannel``
    - ``Auto``

  * - ``TLS/CaCertificate``, ``TLS/PinnedFingerprints``, ``TLS/RevokedSerials``, ``TLS/HostCertificateFile``
    - (empty)

  * - ``TLS/IpTargetPolicy``
    - ``AcceptCaSignedWithHostname``

  * - ``TLS/SniffTimeoutMs``
    - ``200``

  * - ``TLS/Enrollment/*``
    - see :ref:`RefConnectionSecurity`

  * - ``Network/ConnectionLimit/*``
    - see :ref:`RefConnectionSecurity`

  * - ``DirectoryBroker/Mode``
    - ``Auto``

  * - ``DirectoryBroker/Host``
    - ``localhost``

  * - ``LDAP/ComputerDnsNameAttribute``
    - ``dNSHostName``

  * - ``Core/SecretMigrationVersion``
    - ``0`` (set by the migration)

The values of ``LDAP/BindPassword`` and ``ExternalVncServer/Password`` are replaced by references to the secret store (e.g. ``secret:ldap/bindPassword``). ``veyon-cli config set`` asks for the values of such keys without displaying them. The default value of ``PipeWireVnc/PersistRestoreToken`` has been changed to ``true``; an explicitly configured ``false`` is kept. ``Network/FeatureWorkerManagerPort`` is no longer used.

Veyon 4.11
----------

Overview
++++++++

Veyon 4.11 adds support for Wayland sessions on Linux through the new PipeWire VNC server plugin. Besides that, the 4.11 series contains numerous improvements for Veyon Master and the file transfer feature as well as extensive security hardening. The most notable changes up to Veyon 4.11.6 are:

* Linux
    - Wayland sessions are supported through the new VNC server plugin :guilabel:`Wayland VNC server (PipeWire/XDG Desktop Portal)` (4.11.0). Veyon Server automatically uses the VNC server plugin matching the session type (x11vnc for X11 sessions, PipeWire for Wayland sessions). The user's approval for sharing the screen can optionally be remembered across restarts (4.11.4). On KDE Plasma 6.3 or newer the approval can be granted in advance with the script ``/usr/share/veyon/veyon-preauth-kde.sh``.
    - Input devices can be blocked in Wayland sessions as well (4.11.0).
    - The authentication of users (logon authentication) no longer uses a setuid helper program. Instead Veyon Server sends the request to Veyon Service via D-Bus, which passes it to the D-Bus-activated systemd service ``veyon-auth-helper.service`` (4.11.5). Since Veyon 4.11.6 authentication requests are limited per calling user.
* Master
    - The new :guilabel:`Visibility mode` setting (:guilabel:`Normal`, :guilabel:`Blurred`, :guilabel:`Hidden`) controls how the computer thumbnails are displayed (4.11.3).
    - The new :guilabel:`Grid sizing mode` setting allows choosing between full-length labels and maximized thumbnails with truncated labels (4.11.4).
    - The new display label :guilabel:`Computer and user name` is available (4.11.5).
    - The identity entered by a user in a guest session is cached by Veyon Server until the session ends or the server is restarted. The new action :guilabel:`Identify users` asks users in guest sessions to identify themselves again (4.11.5).
* File transfer
    - Source and destination directories can be chosen at runtime in the file transfer and file collect dialogs (4.11.0). The new option :guilabel:`Allow master to choose the destination directory` allows disabling this for distributed files (4.11.5).
    - The file collect dialog offers options for handling subfolders (4.11.0). Files that could not be collected are listed together with the reason (4.11.5).
* Service and server
    - The number of simultaneous server connections can be limited with the new setting :guilabel:`Maximum simultaneous server connections` (4.11.1).
    - The synchronization of demo clients has been reworked and the default framebuffer update interval of the demo server has been reduced to 50 ms (4.11.1).
* Text messages
    - An optional custom title can be entered for text messages (4.11.1).
    - Rich text is sanitized before it is displayed: only allowed tags, only http(s) and mailto links and a limited length are accepted (4.11.6).
* LDAP
    - User groups can be queried from an attribute of the user object (:guilabel:`Query user groups from user attribute`, 4.11.4).
* Windows
    - Newly created or imported private key files are protected by an access control list (ACL) (4.11.5). See the upgrade notes below.
    - A low-level keyboard hook is used if the Interception driver is not available (4.11.5).
    - The installer no longer blocks silent installations with message boxes and returns exit code 1 if importing the configuration via ``/ApplyConfig`` failed and 740 if it is run without administrator privileges (4.11.6).
* WebAPI
    - The WebAPI server does not start any longer if HTTPS is enabled but the TLS setup fails (4.11.1).
    - Credentials, session tokens and sensitive feature arguments are no longer written to log files (4.11.5).
    - The new command ``veyon-cli webapi help`` has been added (4.11.5).
    - HTTPS with Qt 6.8 or newer has been fixed. TLS 1.3 is enforced and the full certificate chain is loaded (4.11.6).
* Configurator
    - The configuration can be applied with :kbd:`Ctrl+S` (4.11.5).
* Security
    - The VNC and Veyon protocol handling has been hardened, e.g. through size limits for authentication messages.
    - Feature workers have to authenticate when connecting to Veyon Server.
    - The internal VNC servers only listen at localhost.
    - Path traversal in file transfers and unsafe truncation of files via symbolic links or reparse points are prevented (4.11.5).

Structural changes
++++++++++++++++++

The following components have been added on Linux:

* The PipeWire VNC server plugin uses the application ID ``io.veyon.veyon-server`` with the XDG Desktop Portal. For this purpose the files ``io.veyon.veyon-server.desktop`` and the D-Bus service file ``io.veyon.veyon-server.service`` are installed.
* The setuid helper program ``veyon-input-helper`` blocks input devices in Wayland sessions.
* Since Veyon 4.11.5 Veyon Service owns the D-Bus system bus name ``io.veyon.veyon-service`` (interface ``io.veyon.VeyonService``) and the authentication helper ``veyon-auth-helper`` is started via the D-Bus name ``io.veyon.AuthHelper`` and the systemd service ``veyon-auth-helper.service``. ``veyon-auth-helper`` is no longer a setuid program. The corresponding D-Bus policy files are installed to ``/usr/share/dbus-1/system.d``.

When upgrading to Veyon 4.11, please note:

* Since Veyon 4.11.5 plugins and add-ons are only loaded if they have been built for exactly the same Veyon version (major, minor and patch version). Otherwise the message "plugin … is incompatible with this Veyon version and was not loaded" is logged. Therefore always upgrade add-ons together with Veyon.
* Since Veyon 4.11.5 private key files created or imported on Windows can only be read by the user who created or imported them and by administrators. Set an access group for the private key (e.g. via ``veyon-cli authkeys setaccessgroup``) so that the teachers can use it.
* Since Veyon 4.11.1 all configuration migration steps are executed when upgrading across several minor versions. Previously only the first step was executed.

Configuration changes
+++++++++++++++++++++

No configuration keys have been renamed in Veyon 4.11. The following configuration keys have been added:

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Key
    - Default
    - Since

  * - ``Service/ServerConnectionLimit``
    - ``128``
    - 4.11.1

  * - ``Master/ComputerMonitoringVisibilityMode``
    - ``Normal``
    - 4.11.3

  * - ``Master/ComputerMonitoringGridSizingMode``
    - ``FullLengthLabels``
    - 4.11.4

  * - ``PipeWireVnc/PersistRestoreToken``
    - ``false``
    - 4.11.4

  * - ``LDAP/QueryUserGroupsFromUserAttribute``
    - ``false``
    - 4.11.4

  * - ``LDAP/UserGroupsAttribute``
    - (empty)
    - 4.11.4

  * - ``FileTransfer/AllowCustomDestinationDirectory``
    - ``true``
    - 4.11.5

The default value of ``Demo/FramebufferUpdateInterval`` has been changed from 100 to 50 ms in Veyon 4.11.1.

Veyon 4.10
----------

Overview
++++++++

Veyon 4.10 introduces a new feature for collecting files, complementing the existing feature for distributing files. There's also a new setting to request users in guest/anonymous sessions to enter their names in order to identify themselves. The real names are then shown in Veyon Master and can also be used for grouping collected files.

Structural changes
++++++++++++++++++

There are no structural changes in Veyon 4.10.

Configuration changes
+++++++++++++++++++++

Two configuration keys have been renamed in Veyon 4.10. Their values are not migrated, so the corresponding settings have to be checked after upgrading.

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Old name
    - New name

  * - ``Windows/InterferingWindowHandling``
    - ``Windows/InterferingWindowsHandling``

  * - ``FileTransfer/CollectedFilesGroupingAttibute``
    - ``FileTransfer/CollectedFilesGroupingAttibute1``

The key for the handling of interfering windows has been renamed on purpose (also in Veyon 4.9.8), so that this handling is disabled after upgrading. Its default value is now ``None``. The grouping attribute for collected files has been renamed in Veyon 4.10.1, when the keys ``FileTransfer/CollectedFilesGroupingAttibute2`` and ``FileTransfer/CollectedFilesGroupingAttibute3`` (default ``None``) were added.

The following configuration keys have been added:

* ``FileTransfer/CollectedFilesDestinationDirectory``, ``FileTransfer/CollectedFilesGroupingMode``, ``FileTransfer/CollectingMode``, ``FileTransfer/CollectionDirectory``, ``FileTransfer/CollectFilesRecursively``, ``FileTransfer/FilesToCollectSourceDirectory`` and ``FileTransfer/FilesToExcludeFromCollecting`` for collecting files
* ``Master/GuestUserProperty`` and ``Master/GuestUserValue`` (default ``Guest``) for identifying users in guest sessions, ``Master/GuestUserIdentityExtensionType`` and ``Master/GuestUserIdentityExtensionValue`` for extending their identities with a prefix or suffix (4.10.4)
* ``Linux/UserLoginInputStartDelay``, ``Linux/UserLoginControlKeyPressInterval`` and ``Linux/UserLoginTextInputKeyPressInterval`` for the user login feature on Linux
* ``Windows/DisableTouchDevicesForScreenLock`` (default ``true``), ``Windows/DisableKeyboardDevicesForScreenLock`` and ``Windows/DisableMouseDevicesForScreenLock`` (default ``false``) for disabling input devices during the screen lock (4.10.3)

Veyon 4.9
---------

Overview
++++++++

Veyon 4.9 comes with the new commercial Entra ID Connector add-on, allowing to work with devices, users and groups from the Entra ID cloud platform. The Windows version of Veyon is now based on the latest Qt 6.7 framework and OpenSSL 3.3.

Structural changes
++++++++++++++++++

The user groups backend is no longer specific to the access control feature but used in other scopes as well. This allows e.g. changing the access group of authentication keys to Entra ID groups. While this has no effect on existing features, the relevant configuration keys have been renamed to match the new scope. See the next subsection for details.

Configuration changes
+++++++++++++++++++++

Two configuration keys have been renamed in Veyon 4.9. When upgrading to Veyon 4.9 or newer the new configuration keys will be populated with the values of the old keys automatically.

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Old name
    - New name

  * - ``AccessControl/UserGroupsBackend``
    - ``UserGroups/Backend``

  * - ``AccessControl/DomainGroupsEnabled``
    - ``UserGroups/UseDomainUserGroups``


Veyon 4.8
---------

Overview
++++++++

Veyon 4.8 introduces image quality control mechanisms to better meet bandwidth contraints, especially in Wi-Fi networks. A static image quality can now be configured for monitoring mode and remote access views. The demo server controls the image quality dynamically based on the used bandwidth between two key frames and the configured bandwidth limit.

The Windows version of Veyon is now based on the latest Qt 6.5 framework as well as OpenSSL 3 and UltraVNC 1.4.2.0. Also the build environment has been updated to Debian 11 (i.e. GCC 10 and MinGW runtime 8). This allowed us to enable Link Time Optimization (LTO) resulting in better overall performance.

Structural changes
++++++++++++++++++

The WebAPI has been changed such that the ``/api/v1/user`` endpoint does not return the session ID any longer. Instead the new ``/api/v1/session`` endpoint should be used which also provides additional information about the session.

Configuration changes
+++++++++++++++++++++

No configuration keys have been changed or renamed in Veyon 4.8.

Veyon 4.7
---------

Overview
++++++++

Veyon 4.7 is the last minor release series of Veyon 4. One of the most long-awaited features is certainly the new screen selection menu in the remote access window. Also the overall performance and responsiveness has been improved thanks to a revised mechanism for sending and receiving control messages. Besides that, several issues from previous versions have been resolved.

* Core
    - Fixed binary compatibility issues between different versions of LibVNCServer/LibVNCClient.
    - Messages in log files (especially debug messages) are now much more human readable.
* Plugins
    - Demo: Screens in the Demo menu are now displayed with their actual hardware name and connector type/index.
    - LDAP: Fixed querying members of a group when the nested groups option is enabled.
    - TextMessage: Students can now select and copy the text message or parts of it.
    - TextMessage: Rich text (i.e. formatted text including hyperlinks) can now be entered and sent to students.
    - RemoteAccess: For remote computers with multiple screens, a button with a screen selection menu has been added.
    - RemoteAccess: The login name of the remote user is shown in the window title, if the full name is not available.
    - WebAPI: The header field lookup (e.g. for the connection UID) is now case insensitive.
* Linux
    - The parameter order for the ``ping`` utility has been improved.
    - Issues regarding the session identification have been fixed, solving various issues when running ``veyon-server`` manually e.g. via autostart entries.
* Master
    - A regression in Veyon 4.6.0 has been fixed to make the computer and user search case insensitive again.
    - Control messages between computers are now sent asynchronously which improves performance and responsiveness while reducing the CPU load.
    - When closing the program, it now stops all features on the student computers and waits until all corresponding control messages have been sent.
    - A new filter button has been added to show computers with logged on users only.
    - The dialog for confirming actions such as powering off computers only emphasizes *ALL* computers if all computers are selected.
    - If available, the full name of the user is now preferred in the tooltip.
* Server
    - Server-side framebuffer update rate control has been added which improves performance and responsive.
* Windows
    - Added an explicit initialization of the WinSock layer to prevent networking issues.
    - The service control has been made more resilient.
    - The Windows ICMP API is now used to ping computers in favor of calling the external ``ping`` utility.
    - Several 3rdparty libraries have been updated (Qt 5.12.12 snapshot, TurboJPEG 2.1.2, OpenLDAP 2.5.10 snapshot)

Even though there have been changes to the core and networking layer, there's only a small to medium risk for regressions, since most of the features haven't been touched. To benefit from the performance improvements, both teacher and student computers should be upgraded to Veyon 4.7.

Since the underlying LDAP library has been updated, users of Veyon's LDAP backend should test if Veyon 4.7 is able to retrieve all relevant information from your LDAP/AD server as usual.

Structural changes
++++++++++++++++++

There are no structural changes in Veyon 4.7.

Configuration changes
+++++++++++++++++++++

No configuration keys have been changed or renamed in Veyon 4.7.

Veyon 4.6
---------

Overview
++++++++

Most notably in Veyon 4.6 the remote access module has been redesigned to reuse the computer connection of the main window. This way users get instant access to computers when starting the remote control or view feature and no longer have to wait until the connection has been established (which could take up to several seconds). Also users can now press and hold the left mouse button on a computer. This shows the computer's screen in fullscreen and realtime until the mouse button is released again. Veyon CLI gained two new modules for managing plugins and features. This allows starting and stopping Veyon features remotely on the command line, e.g. for scripting and automation tasks. On Linux the Veyon Service component has been greatly improved to start and stop Veyon Server instances more reliably on session changes (user logon/logoff etc.). In addition to the existing *single and multi session modes*, there's now a new *active session mode* on Windows which starts a single Veyon Server instance for the currently active local or remote session. This is very useful for environments in which some students are logged in locally while others access unoccupied computers via RDP from home.

Since mostly only a few specific modules have been changed or enhanced, there's a rather low risk for regressions in general. Especially Linux users are advised to upgrade soon to solve problems with the Veyon Service.

* Core
    - Protocol errors during the initial authentication phase are handled more reliably. This fixes problems when connecting to incompatible servers accidentally.
* CLI
    - The ``plugin`` and ``feature`` modules have been added.
    - The ``config`` and ``shell`` plugins have been integrated as static modules.
* Plugins
    - Demo: The visual feedback when (re-)connecting has been redesigned.
    - DesktopServices: The *Run program* feature has been renamed to *Start application*.
    - RemoteAccess: The visual feedback when (re-)connecting has been redesigned.
    - RemoteAccess: The computer connection of the main window is reused if available resulting in immediate access to the remote computer.
    - RemoteAccess: The remote cursor is no longer used in view only mode to prevent occasionally observed render artifacts.
    - UserSessionControl: Non-user sessions (such as display manager/login screen sessions) are no longer terminated by the user logoff feature.
    - WebAPI: An error code has been added to report protocol errors occuring while connecting to the Veyon Server.
    - WebAPI: The connection limit is enforced at the HTTP server level already to properly report the connection limit reached error instead of timing out.
    - WebAPI: Skip ping for hosts which no connection could be established to. This allows using a higher connection limit on Linux when the number of open file descriptors is limited.
* Linux
    - SHM support is being detected more reliably.
    - Logging off users is now initiated properly through the environment-specific session manager while ``systemd-logind`` is used as fallback only. This fixes the display manager (especially GDM3) not being shown again after logoff.
    - Reboot and power down via ``systemd-logind`` has been improved while the environment-specific session manager is used as fallback only. The reboot and poweroff binaries are not used any longer.
* Master
    - In addition to the hostname, the computer display name is shown in the tooltip of a computer.
    - A computer's screen is shown in fullscreen and realtime while pressing and holding the left mouse button on a computer.
    - For Linux clients, *[no user]* is displayed as the user name instead of the name of the display manager user.
* Server
    - Hostnames of connected computers (shown in the tooltip of the tray icon) are now reverse resolved in background to keep connections responsive.
* Windows
    - The 3rdparty component UltraVNC has been updated to the latest version.
    - The new *Active session mode* has been implemented.
    - Querying local and domain user groups has been improved to share more code in common and log more details in case of errors.
    - The Veyon Service additionally depends on the LanmanWorkstation and LSM services to improve reliability on start.
    - Several 3rdparty libraries have been updated (Qt 5.12.11 snapshot, OpenSSL 1.1.1l, TurboJPEG 2.1.1)

Structural changes
++++++++++++++++++

In Veyon 4.6 the *Run program* feature has been renamed to *Start application* but works identically.

Configuration changes
+++++++++++++++++++++

One configuration key has been renamed in Veyon 4.6. When upgrading to Veyon 4.6 or newer this new configuration key will be populated with the value of the old key automatically.

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Old name
    - New name

  * - ``DesktopServices/PredefinedPrograms``
    - ``DesktopServices/PredefinedApplications``

Veyon 4.5
---------

Overview
++++++++

Veyon 4.5 is the release series with the most changes since Veyon 4.0. Most notably, Veyon 4.5 includes a new WebAPI plugin which allows accessing computers by 3rdparty products via HTTP. Veyon Master introduces the new monitoring panels *Slideshow* and *Spotlight*. The demo mode has been greatly extended and improved. It's now possible to share a student's screen instead of the own screen easily. In environments where multiple monitors are connected to the computer running Veyon Master, the user can now choose to share a specific monitor only. Moreover, the performance and responsiveness of the demo mode is much better thanks to the demo server now being multithreaded. At the same time Veyon 4.5 focuses on application and desktop virtualization environments by delivering extended and improved multi session support. Additionally various compatibility issues on Linux have been fixed and the file transfer plugin received a configuration page.

* Core
    - The feature plugin API has been revised.
    - The invocation of worker processes and communication with them has been improved, resulting in increased reliability of certain Veyon features such as the demo mode.
    - Session IDs are now managed internally. This allows reusing a session ID after a user session has been closed. RDP session IDs (which are increased continuously) are no longer used for calculating server port numbers.
* Configurator
    - Several parts of the user interface have been improved.
    - Settings for new Veyon Master features have been added.
* Plugins
    - Demo: The server has been refactored to be multithreaded which improves performance and responsiveness especially with many clients.
    - Demo: A feature has been added to share a user's screen instead of the own one.
    - Demo: The modes (window/fullscreen) have been made subfeatures displayed in a drop down menu.
    - Demo: A feature has been added to share only one of multiple own screens.
    - FileTransfer: A configuration page has been added allowing to configure source and destination folders.
    - RemoteAccess: The username is now displayed in the window title.
    - WebAPI: Added a new plugin offering a RESTful API for accessing Veyon Server instances.
* Linux
    - The reboot/poweroff functions now prefer using systemd-logind.
    - The reboot/poweroff functions now look for binaries in /sbin and /usr/sbin if they are not in the PATH environment variable.
    - The user session management code has been improved to start Veyon Server more reliably.
    - The screenlock feature is now working properly with most desktop environments.
* Master
    - The new Slideshow panel cycles through all computers and shows a magnified view of each computer for a short time.
    - The new Spotlight panel shows one or multiple computers in realtime. This allows keeping an eye on users requiring special attention.
    - The size of computer icons is now always adjusted automatically whenever the panel is resized or computers are added or removed.
    - States and sizes of panels are now saved when closing the program and restored upon the next start.
    - The aspect ratio of computer icons is now adjusted to the original screen sizes.
* Server
    - A notification is now shown for both incomplete and failed authentication attempts.
    - Support for external VNC servers without any authentication/password configured has been added.
* Windows
    - The Interception driver is now disabled in multi session mode to prevent issues with hanging RDP sessions.
    - The 3rdparty component UltraVNC has been updated to the latest version.
    - Several 3rdparty libraries have been updated (Qt 5.12.11 snapshot, OpenLDAP 2.4.56, OpenSSL 1.1.1h)

Due to the large number of changes, there's a medium risk for regressions. Therefore especially the initial release (v4.5.0) should be tested thoroughly before deploying.

Structural changes
++++++++++++++++++

There are no structural changes in Veyon 4.5.

Configuration changes
+++++++++++++++++++++

Several configuration keys have been renamed in Veyon 4.5. When upgrading to Veyon 4.5 or newer the new configuration keys will be populated with the values of the old keys automatically.

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Old name
    - New name

  * - ``Network/PrimaryServicePort``
    - ``Network/VeyonServerPort``

  * - ``Master/AutoAdjustGridSize``
    - ``Master/AutoAdjustIconSize``

  * - ``Master/LocalComputerHidden``
    - ``Master/HideLocalComputer``

  * - ``Master/ComputerFilterHidden``
    - ``Master/HideComputerFilter``

Veyon 4.4
---------

Overview
++++++++

Veyon 4.4 is mostly identical to Veyon 4.3. The most notable change is the updated VNC and networking stack which provides even better reliability. As a result Veyon 4.4 uses slightly different techniques and settings when establishing connections to client computers, so the new version should be tested thoroughly before deployment. Apart from this, the risk of regressions is very low.

Structural changes
++++++++++++++++++

There are no structural changes in Veyon 4.4.

Configuration changes
+++++++++++++++++++++

No configuration keys have been changed or renamed. Various internal settings of the VNC and networking stack (such as timeouts and intervals) are now configurable at the command line for debugging and tuning purposes.

Veyon 4.3
---------

Overview
++++++++

Veyon 4.3 is mostly identical to Veyon 4.2. A new plugin has been added which allows logging in a particular user remotely on all computers. The ``config`` CLI module has been improved to handle specific data types (such as JSON data and option indices) more intelligently. Upgrading to Veyon 4.3 does not require any configuration changes. Since only a new plugin has been added and some commands of the ``config`` CLI module have been extended the risk of regressions is very low.

Structural changes
++++++++++++++++++

There are no structural changes in Veyon 4.3.

Configuration changes
+++++++++++++++++++++

No configuration keys have been changed or renamed. The only new configuration keys are directly related to the new remote log in feature and usually do not have to be changed.

Veyon 4.2
---------

Overview
++++++++

Veyon 4.2 continues the Veyon 4 major release series with many internal modernizations, user interface optimizations and performance improvements in many areas. Veyon 4.2 lays the foundation for commercial add-ons offered starting in the second half of 2019. The following new features and improvements can be found in Veyon 4.2:

* Core
   - The network object management layer has been revised to allow using multi-level hierarchies in commercial add-ons.
   - The automatic detection of user interface language in some countries has been improved (e.g. use German in Austria or Switzerland).
   - Context information in log messages have been improved.
* Master
   - The computer sort order can now be configured.
   - The internal data models have been improved leading to more stability and reliability.
   - The connection and message handling has been improved to reduce latencies.
* Configurator
   - New view modes "Standard" and "Advanced" have been added.
   - An authentication test functionality has been added.
* Plugins
   - The new file transfer plugin allows sending files to all users and open them automatically if requested.
   - Wake-on-LAN can be used in the CLI via the power module.
   - The builtin network object directory gained support for importing CSV files with a type column.
   - The power down feature supports additional options to install updates, confirm shutdown or power down after timeout.
   - Users can now add custom programs and websites to the respective menu.
   - Thumbnail updates can be slowed down while the demo mode is active. This improves performance and reduces network traffic.
* LDAP
   - Browse buttons have been added to the configuration pages.
   - A new attribute for the computer display name has been added.
   - Computer attribute queries have been optimized to decrease load on the LDAP/AD server.
   - Computer location queries used by access control have been fixed if containers/OUs are used as locations.
   - The result messages of the integration tests have been improved.
* Linux
   - A configuration page with platform-specific settings has been added.
   - The PAM service ``login`` instead of ``su`` is now used to authenticate users.
   - Support for using a custom PAM service such as ``veyon`` has been added.
* Windows
   - A configuration page with platform-specific settings has been added.
   - Platform-specific network code has been improved for more reliable network connections.
   - An alternative authentication mechanism has been added for cases where the SSPI-based mechanism does not work.
   - The screen lock feature can now disable and hide the taskbar, start button and start menu.
   - The underlying Qt framework has been updated to the LTS version 5.12 leading to better Windows 10 support.
   - Performance and security of the builtin UltraVNC server have been improved.

Structural changes
++++++++++++++++++

Starting with Veyon 4.2 the more generic term *location* instead of *room* is used wherever appropriate. This affects both the user interface and configuration key names. The wording has been changed to better reflect where computers are located in multi-level hierarchies.

In Veyon 4.2 the command line utility has been renamed to ``veyon-cli``. All occurrences of the old name ``veyon-ctl`` in your scripts and installation routines have to be replaced accordingly. On Windows there's also a new non-console version ``veyon-wcli`` which allows automating tasks without irritating command line window popups.

On Linux the systemd unit has been renamed from ``veyon-service.service`` to ``veyon.service``.

The Veyon Configurator no longer shows all configuration options per default in order to present a cleaner user interface. If you miss certain advanced options you can switch the view to :guilabel:`Advanced` through the :guilabel:`View` menu.

Configuration changes
+++++++++++++++++++++

Several configuration keys have been renamed in Veyon 4.2. When upgrading to Veyon 4.2 or newer the new configuration keys will be populated with the values of the old keys automatically.

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Old name
    - New name

  * - ``Service/SoftwareSASEnabled``
    - ``Windows/SoftwareSASEnabled``

  * - ``Master/AutoSwitchToCurrentRoom``
    - ``Master/AutoSelectCurrentLocation``

  * - ``Master/OnlyCurrentRoomVisible``
    - ``Master/ShowCurrentLocationOnly``

  * - ``Master/ManualRoomAdditionAllowed``
    - ``Master/AllowAddingHiddenLocations``

  * - ``Master/EmptyRoomsHidden``
    - ``Master/HideEmptyLocations``

  * - ``Master/OpenComputerManagementAtStart``
    - ``Master/AutoOpenComputerSelectPanel``

  * - ``Master/ConfirmDangerousActions``
    - ``Master/ConfirmUnsafeActions``

  * - ``LDAP/UserLoginAttribute``
    - ``LDAP/UserLoginNameAttribute``

  * - ``LDAP/ComputerRoomMembersByAttribute``
    - ``LDAP/ComputerLocationsByAttribute``

  * - ``LDAP/ComputerRoomMembersByContainer``
    - ``LDAP/ComputerLocationsByContainer``

  * - ``LDAP/ComputerRoomAttribute``
    - ``LDAP/ComputerLocationAttribute``

  * - ``LDAP/ComputerRoomNameAttribute``
    - ``LDAP/LocationNameAttribute``

Veyon 4.1
---------

Overview
++++++++

Veyon 4.1 was the first feature release series of Veyon 4. Even though not visible to the end user the most notable change is the platform support modularization, i.e. all platform-specific functions have been moved to distinct plugins. This has significantly improved the support of the individual platforms and makes it easier to support further platforms in the future. In addition to that Veyon 4.1 offers many improvements and new features compared to 4.0:

* Core
    - All passwords in configuration are now encrypted.
    - Platform-specific code has been moved into platform plugins.
* Master
   - Computers can now be arranged via drag and drop.
   - A button for hiding powered off computers has been added.
   - Refresh interval, background color and thumbnail caption are now configurable.
* Plugins
   - Authentication key management for both Configurator and command line has been revised completely.
   - Computers and rooms can now be managed at the command line.
   - Computers and rooms can now be imported from CSV and text files.
   - Predefined programs and websites for "run program" and "open website" features can be configured.
* LDAP
    - Support for encrypted SSL/TLS connections has been added.
* Linux
   - Full systemd service support
   - The shutdown/reboot/session logout mechanisms have been rewritten to use DBus calls.
* Windows
    - All builds are based on an updated toolchain with GCC 7.3, Qt 5.9 LTS and OpenSSL 1.1.

Structural changes
++++++++++++++++++

As part of the changes for systemd support on Linux, in Veyon 4.1 the Veyon Service component has been split into two separate components. The Veyon Service no longer contains the actual functions to provide access to a computer. These functions have been moved into the new Veyon Server component which runs as a standalone process in user sessions. The Veyon Service now only monitors user sessions on a computer and starts Veyon Server instances within these sessions.

The ``LocalData`` plugin has been split into the ``BuiltinDirectory`` and ``SystemUserGroups`` plugins. This allows using different data sources for access control, e.g. computers from an LDAP directory in combination with local user groups. After upgrading you should verify that the appropriate network object directory and access control user groups backend are selected as desired.

Configuration changes
+++++++++++++++++++++

The following configuration keys have changed in Veyon 4.1:

.. describe:: ExternalVncServer/Password

    In Veyon 4.0 this key contained the unencrypted password for an external VNC server. Starting with Veyon 4.1 this password is always stored encrypted. It will be encrypted automatically when upgrading the configuration to 4.1. There's no way to encrypt the password manually. When downgrading to 4.0 the password needs to be set explicitly again.

.. describe:: LDAP/BindPassword

    In Veyon 4.0 this key contained the unencrypted LDAP bind password. Starting with Veyon 4.1 this password is always stored encrypted. It will be encrypted automatically when upgrading the configuration to 4.1. There's no way to encrypt the password manually. When downgrading to 4.0 the password needs to be set explicitly again.

.. describe:: LDAP/UsersFilter, LDAP/UserGroupsFilter, LDAP/ComputersFilter, LDAP/ComputerGroupsFilter, LDAP/ComputerContainersFilter

    Veyon 4.0 used a non-standard syntax for LDAP filters. This has been fixed in Veyon 4.1 where all filter expressions must be placed in parentheses. The expressions will be adjusted automatically when upgrading the configuration to 4.1.

.. describe:: BuiltinDirectory/NetworkObjects

    In Veyon 4.0 the builtin network object directory was provided by a different plugin. Starting with Veyon 4.1 locations and computers are stored in ``BuiltinDirectory/NetworkObjects`` instead of ``LocalData/NetworkObjects``.

Veyon 4.0
---------

Veyon 4.0 was the first release series of Veyon 4, the successor of iTALC. It features a modular architecture, a rewritten Master application and LDAP/AD support. As of December 2018 the Veyon 4.0.x series is marked end-of-life and will not receive updates any longer.
