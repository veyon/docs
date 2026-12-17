.. index:: Troubleshooting, Debugging, Error analysis, Error correction

.. _Troubleshooting:

Troubleshooting
===============

.. important:: If you encounter interaction or connection problems between master and client computers you should always ensure that an identical Veyon configuration is used on all computers. To avoid problems in general it's recommended to automate the configuration transfer during :ref:`installation <AutoInstall>` or via the :ref:`CommandLineInterface` instead of importing the configuration manually using the Veyon Configurator. The configuration must also be transferred to all affected computers each time a change is made during troubleshooting.

Computers can't be accessed
---------------------------

There are multiple causes which can prevent access to a computer using Veyon Master.

Networking problems
+++++++++++++++++++

.. index:: Connectivity problems

First of all the general network connectivity of the computer should be checked. Use the utility ``ping`` (which is usually included with every operating system) to diagnose connectivity problems.

Problems with the Veyon Service
+++++++++++++++++++++++++++++++

If the computer can be pinged you should verify that the Veyon Service is running correctly. Open the Veyon Configurator and open the configuration page :ref:`RefService`. In the section :ref:`RefServiceGeneral` the status of the service should be displayed with status *Running*. Otherwise the service can be started using the button :guilabel:`Start service`. If this is not successful you should try reinstalling Veyon. If a new installation does not help you can check the log files of the Veyon Service as well as the logging messages of the operating system for error messages and possible causes. Additionally you can find more hints or settings in the service management of your operating system.

.. index:: Log files

.. _TroubleshootingLogFiles:

Log files
+++++++++

Starting with Veyon 4.12 programs running with administrator privileges write their log files (e.g. :file:`VeyonService.log` and :file:`VeyonServer.log`) to :file:`/var/log/veyon` on Linux and to :file:`%ProgramData%\\Veyon\\logs` on Windows. This includes Veyon Configurator and Veyon CLI with administrator privileges. In Wayland sessions the Veyon Server runs as the logged on user and therefore writes its log file like the other programs of the user. Programs running in the context of a user such as Veyon Master, Veyon CLI without administrator privileges and the Veyon Worker processes in the user session write their log files to the temporary directory of the user (Windows) or to its subdirectory :file:`veyon-<login name>` (Linux, e.g. :file:`/tmp/veyon-student`). This directory can be changed via the :ref:`log file directory <RefLogFileDirectory>` setting. Up to Veyon 4.11 the log files of the Veyon Service and the Veyon Server were written to :file:`C:\\Windows\\SystemTemp`, :file:`C:\\Windows\\Temp` or :file:`/tmp`.

.. index:: telnet, netstat

Service and firewall settings
+++++++++++++++++++++++++++++

If the service is running you have to ensure that it is listening for incoming connections on the correct network port. You can verify that on the local computer using ``telnet``:

.. code-block:: none

    telnet localhost 11100

Besides general program output the character string ``RFB 003.008`` must be displayed after a short delay. If the setting :guilabel:`Incoming connections (this computer)` is set to :guilabel:`Required – TLS only`, the connection is closed instead, since only encrypted connections are accepted. In this case use ``veyon-cli tls pins collect --dry-run <HOST>`` on another computer, which reports whether the computer can be reached and which key it presents. If the output does not contain these characters you should check the :ref:`network port number settings <RefNetworkPortNumbers>` and :ref:`Miscellaneous network settings <RefNetworkMisc>`, especially the Veyon server port number. You should try to reset them to their default values.

Next the same access has to be possible from a different computer in the network. The utility ``telnet`` can be used again for the diagnosis. The program argument ``localhost`` has to be replaced with the name or IP address of the corresponding computer. If the access fails please ensure that the option :guilabel:`Allow connections from localhost only` in the :ref:`Miscellaneous network settings <RefNetworkMisc>` is disabled. Additionally :ref:`computer access control <ComputerAccessControl>` should be disabled initially as the service otherwise might listen on ``localhost`` only. This can happen if the external access would be denied because of currently matching rules. If both settings are correct the output of

.. code-block:: none

    netstat -a

has to indicate that the service is not (only) listening on ``localhost`` or ``127.0.0.1`` (status ``LISTEN`` or similar).

If the port access from remote computers still fails usually a firewall prevents the access and has to be reconfigured accordingly. On Linux this concerns settings of ``iptables``, ``ufw`` etc. Consult the corresponding manuals of the used software. On Windows Veyon automatically configures the integrated Windows firewall if the option :guilabel:`Enable firewall exception` in the :ref:`Miscellaneous network settings <RefNetworkMisc>` is set to its default value (*enabled*). If a 3rd party firewall solution is used it must be configured to allow external access to TCP ports 11100 (Veyon server port) and 11400 (demo server) and, on the CA host, 11010 (enrollment). See :ref:`ArchitecturePorts` for all ports.

Authentication settings
+++++++++++++++++++++++

Another cause of the error can be wrong or insufficient :ref:`authentication settings <RefAuthentication>`. For first tests you should select :ref:`logon authentication <ConfLogonAuthentication>` instead of :ref:`key file authentication <ConfKeyFileAuthentication>` on both computers. As soon as the authentication test is successful on the local computer external access will also work.

If :ref:`key file authentication <ConfKeyFileAuthentication>` is used the key files on master and client computers must match exactly. On client computers the public key file must have exactly the same content **and the same name** as on the master computer. If the access still fails the access permissions to the key files may be wrong. The Veyon Service needs to have read permissions on the *public key file* while the user of Veyon Master has to be able to read the *private key file*. Starting with Veyon 4.11.5 private keys created or imported on Windows are only readable for the user who created or imported them (usually the administrator) and for administrators. If teachers can no longer access computers after creating or importing a key, set an access group for the private key, e.g. ``veyon-cli authkeys setaccessgroup teacher/private <GROUP>``. If the problem persists the :ref:`key file directories <RefKeyFileDirectories>` of the key files should be deleted on all computers and a new key pair generated on the master computer. The public key must then be imported again on all client computers.

Settings for computer access control
++++++++++++++++++++++++++++++++++++

An incorrect configuration of computer access control can also lead to computers being inaccessible. Initially it's recommended to disable :ref:`computer access control <ComputerAccessControl>` completely using the Veyon Configurator. This allows you to determine which method of computer access control may be configured incorrectly.

If :ref:`authorized user groups for computer access <RefAuthorizedUserGroups>` are used you should check whether the list of authorized user groups is complete and whether the accessing user is a member of one of these user groups.

Improperly configured :ref:`access control rules <AccessControlRules>` can also cause problems with accessing computers. It is necessary to always specify at least one rule to allow access under certain conditions. If this is ensured, a temporary test rule can be inserted at the end of the list for further debugging. This rule should be configured so that the option :guilabel:`Always process rule and ignore conditions` is enabled and the action :guilabel:`Allow access` is selected. This rule can then be moved up in the rule list step by step until the test returns the desired positive results and the access works. The access rule located directly below the test rule is then the cause for the access denial and can be examined more closely and corrected accordingly. Don't forget to remove the test rule afterwards to prevent unauthorized access.

Anti-virus software
+++++++++++++++++++

It has been reported by some users that an installed anti-virus software caused problems with Veyon, especially regarding the Veyon Service. As part of the troubleshooting process you should temporarily disable the anti-virus software in order to figure out whether the anti-virus software is the cause of error. If so, try to add an exception for the Veyon Service after enabling the anti-virus software again. Alternatively contact the vendor of your anti-virus software for further assistance.

.. _TroubleshootingConnectionLimit:

Connection limit reached
++++++++++++++++++++++++

Starting with Veyon 4.11.1 the number of simultaneous connections to a Veyon Server is limited (setting :guilabel:`Maximum simultaneous server connections` in section :ref:`RefServiceGeneral`, default *128*). If the limit is reached, further connections are rejected and the log file of the Veyon Server contains messages such as *"rejecting connection from <IP> because the connection limit of <N> has been reached"*. In this case increase the limit, e.g. if many Veyon Master instances or WebAPI connections access the same computer.

Starting with Veyon 4.12 the Veyon Server additionally limits connections which are not authenticated yet: at most 32 at a time, at most 10 in quick succession from one address (afterwards one more every 6 seconds) and 10 seconds for completing the authentication. After repeated failed authentication attempts an address has to wait increasingly longer, up to 5 minutes. Addresses which authenticated successfully within the last 30 minutes are not affected by this waiting time, so that a teacher computer is not locked out by failed attempts from the same address (e.g. on a terminal server). The values can be adjusted with the hidden ``Network/ConnectionLimit/*`` keys (see :ref:`RefConnectionSecurity`), which should only be changed after consulting the Veyon support.

Time synchronization problems
+++++++++++++++++++++++++++++

When using :ref:`logon authentication <ConfLogonAuthentication>`, Veyon requires the operating system to reliably perform user authentications on all remote computers. Especially in AD/Kerberos-based environments, authentication may not work reliably when the system clock is not synchronized with the domain controller or authentication server and differs significantly. Therefore make sure time synchronization is configured and working properly if you encounter sporadic connectivity problems when using Veyon.

.. index:: TLS errors, Connection security problems, Security problem

.. _TroubleshootingTls:

Connection security problems
----------------------------

Veyon Master shows problems with the connection security on the computer tile and in its tooltip. Teachers only see a short message, the tooltip contains the error code for the administrator:

*Password not sent: identity of this computer not verified*
    The computer was reached, but logon authentication is used and the identity of the computer can't be verified, so Veyon Master doesn't send the password and doesn't connect (see :ref:`SecurityCredentialRule`). Set up the connection security for this computer (certificate or pinned key) or switch to key file authentication.

*No encrypted connection – update Veyon on this computer to 4.12*
    The computer answered without encryption (code ``tls-required-peer-plain``): either Veyon older than 4.12 is installed or :guilabel:`Incoming connections (this computer)` is :guilabel:`Disabled`. Update Veyon on this computer. See :ref:`UpgradeTo412` for mixed installations.

*Security problem – please contact your administrator*
    The identity of the computer could not be verified. Veyon Master doesn't offer any way to ignore this. Look up the error code in the tooltip in the following table.

    .. image:: images/master-tooltip-security-problem.png
       :alt: Tooltip of a computer with the text "Security problem – please contact your administrator" and the line "Connection: failed – server key does not match the pinned fingerprint (pin-mismatch)"
       :align: center

.. list-table::
   :header-rows: 1
   :widths: 25 35 40

   * - Code
     - Message
     - Cause and solution
   * - ``expired``, ``not-yet-valid``
     - certificate expired / not yet valid
     - The certificate of the computer has expired or isn't valid yet. Check the date and time of both computers and the state of the certificate renewal on the computer (:guilabel:`Status` tab, ``veyon-cli tls check``). Request a new certificate with ``veyon-cli tls enroll`` if required.
   * - ``clock-skew``
     - system clock differs by N min from peer
     - The clocks of the two computers differ by more than 5 minutes. Configure time synchronization (NTP) on all computers.
   * - ``name-mismatch``
     - certificate does not match the computer name or address
     - The certificate doesn't contain the name or address used to connect. Check the computer entry in the directory (host name, DNS name) and the setting :guilabel:`Connecting by IP address`. After renaming a computer it requests a new certificate automatically.
   * - ``untrusted-ca``
     - certificate not issued by a trusted certificate authority
     - The computer has a certificate of another CA or a self-signed certificate, and no key is pinned for it. Import the trust bundle on the computer or pin its key.
   * - ``revoked``
     - certificate revoked
     - The certificate was revoked (see :ref:`SecurityRevocation`). A revoked computer can't renew its certificate; it only gets a new one through an approved replace request (see :ref:`requesting a new certificate <SecurityNewCertificate>`).
   * - ``pin-mismatch``
     - server key does not match the pinned fingerprint
     - The computer presents a different key than the pinned one, or pins are configured on the teacher computer but none for this computer (and no CA). In the latter case pin the key of this computer as well. A different key is expected after a reinstallation; otherwise another device may be impersonating the computer. Compare the key on the computer (``veyon-cli tls check``) before replacing the pin.
   * - ``downgrade-suspected``
     - possible downgrade attack
     - A computer with a pinned key answered without encryption. Check whether Veyon on the computer was downgraded or TLS was disabled there; otherwise another device may be answering in its place.
   * - ``handshake-failed``
     - TLS handshake failed
     - The encrypted connection could not be established. Check the log files of both computers.
   * - ``credentials-refused``
     - credentials not sent: server identity not verified
     - See *Password not sent* above.
   * - ``local-server-without-tls``
     - the Veyon Server on this computer answered without its host key …
     - Veyon Master connects to its own computer, which has a host certificate, but its Veyon Server doesn't use it. Restart the Veyon Service, e.g. after a certificate was installed while it was running. Also check whether another program uses the port of the Veyon Server.

.. index:: Temporary key, Ephemeral key

Computer uses a temporary key
    The tooltip shows *encrypted with a temporary key, identity not verifiable* and :guilabel:`Log in` is unavailable with the reason *Computer has no host key (temporary key)*. The Veyon Server of the computer has no usable host key, e.g. because a CA certificate was configured before the Veyon Service started for the first time (no self-signed certificate is created then) and the certificate hasn't been received yet, or because the Veyon Service doesn't pass the host key to a server in a Wayland session (see :ref:`PlatformPtraceScope`). The :guilabel:`Status` tab of the :guilabel:`Connection security` page and the log file of the Veyon Service name the reason.

.. index:: Enrollment problems

Computer doesn't receive a certificate
    Open the :guilabel:`Status` tab of the :guilabel:`Connection security` page on the computer or run ``veyon-cli tls check``. The line :guilabel:`Enrollment:` shows the current state:

    * *waiting for the administrator to approve request …*: the enrollment policy is :guilabel:`Approve` or the computer isn't known in the directory. Approve the request on the CA host (see :ref:`SecurityPolicies`).
    * *requesting a certificate failed: …* or *failed: …*: the message names the cause, e.g. an unreachable CA host (port 11010, firewall), a closed enrollment window, an expired or revoked enrollment token or a denied request. Open the enrollment window or import a new trust bundle, then run ``veyon-cli tls enroll`` or click :guilabel:`Enroll now`.
    * *the installed certificate belongs to another computer (cloned or renamed)…*: the computer was cloned from an image or renamed and requests a new certificate (see :ref:`SecurityImaging`).

    The Veyon Service retries failed requests automatically. If the CA host itself reports problems, see :ref:`SecurityCaHost`.

.. index:: Log in unavailable

Log in is unavailable
    The feature :guilabel:`Log in` sends the password of the user to the computer. It is only available over encrypted connections and, once connection security has been set up, only for computers whose identity Veyon could verify. The tooltip of the disabled button names the reason, e.g. *Computer does not support encrypted connections* or *Computer has no host key (temporary key)*.

Settings are not correctly saved/loaded
---------------------------------------

After updating to a new version of Veyon it may happen in rare cases that some configuration keys are inconsistent and need to be recreated. This can result in settings not being saved or reloaded correctly, such as the builtin location and computer information. In this case the :ref:`configuration should be reset <ConfigReset>` and rebuilt based on the default values.

Locations and computers from LDAP directory are not displayed in Veyon Master
-----------------------------------------------------------------------------

Please make sure that:

* the :ref:`network object directory <RefNetworkObjectDirectory>` on configuration page :guilabel:`General` is set to *LDAP*
* LDAP integration tests :guilabel:`List all computers at a specific location` and :guilabel:`List all locations` are successful and return proper objects
* on the configuration page :guilabel:`Master` all options for fine-tuning the behavior are set to their default values
* the Veyon Service on the computer running Veyon Master is running and the access control allows access to the own computer, since Veyon Master queries the LDAP directory through the local Veyon Service when bind credentials are used (see :ref:`RefDirectoryAccess`). The integration tests of Veyon Configurator connect to the LDAP server directly and therefore also succeed if this is not the case
* the bind password is set on this computer: it is stored in the secret store of each computer and only included in configuration exports with ``--include-secrets`` (see :ref:`LDAPCredentials`)


Selecting current location automatically doesn't work
-----------------------------------------------------

.. index:: Location detection failed

If the :ref:`option automatically selecting the current location <RefAutoSelectLocation>` is activated, but has no effect when starting Veyon Master, you should first make sure that the master computer is also listed as a computer for the respective room in the :ref:`network object directory <RefNetworkObjectDirectory>`.

If the problem persists although all entries in the network object directory are correct, there is usually a problem with the DNS configuration in the network. Make sure that computer names can be resolved to IP addresses and reverse lookups of IP addresses return the corresponding computer names. On most operating systems, the DNS diagnostic tool ``nslookup`` is available for this purpose. Calling the program with the local computer name as an argument must return a valid IP address. A second call with the determined IP address must again return the computer name.

If the function does not work as desired despite correct DNS setup, in the second step the :ref:`log level <RefLoglevel>` can be set to the highest value (*Debug messages and everything else*). After restarting Veyon Master, you can search the log file ``VeyonMaster.log`` in the :ref:`log file directory <RefLogFileDirectory>` for further error causes. The lines with the messages *"initializing locations"* and *"found locations"* indicate which host names and IP addresses were used to determine the location and which locations were eventually determined on the basis of these information.

If the option :ref:`Only show current location <RefShowCurrentLocationOnly>` is enabled and the location of the master computer can't be determined, the message *Location detection failed* is displayed when starting Veyon Master. Starting with Veyon 4.10 no locations and computers are displayed at all in this case. The causes are the same as described above.

.. index:: Ctrl+Alt+Del

Screen lock can be bypassed via Ctrl+Alt+Del
--------------------------------------------

To completely block all keystrokes and keyboard shortcuts in screen lock mode, you must restart your computer after installing Veyon on Windows. Without a restart, the Veyon-specific driver for input devices is not yet active and keystrokes cannot be intercepted.

In demo mode, only a black screen or window with a blue loading spinner is displayed on client computers
--------------------------------------------------------------------------------------------------------

Please make sure that:

* the user of Veyon Master has access to its own computer (i.e. the local Veyon Service). When using the :ref:`key file authentication <ConfKeyFileAuthentication>` make sure the public key is deployed to both student **and** teacher computers.
* in the :ref:`access control ruleset <AccessControlRules>` there's no rule preventing the teacher from accessing its own computer, e.g. a rule prohibiting access to a computer if a teacher is logged on. In this case you should create a rule with the condition :ref:`Accessing computer is localhost <AccessingComputerIsLocalhost>` enabled as far up the list of rules as possible. Otherwise the demo server is unable to access the teacher computer's screen content and distribute it to the client computers.
* in the configuration page :guilabel:`Service` under :ref:`network port numbers <RefNetworkPortNumbers>` the demo server port is set to its default value ``11400``
* on the configuration page :guilabel:`Service` the firewall exception is enabled on the master computer or a third party firewall is configured to allow incoming connections to TCP port ``11400``

Black screen on Linux with Wayland
----------------------------------

Under Wayland the screen content is provided through the XDG Desktop Portal (see :ref:`PlatformWayland`). As long as the screen sharing request has not been approved in the user session, only a black screen is displayed in Veyon Master. Make sure that the request is approved on the client computer, that PipeWire and a suitable portal backend are installed and that the VNC server plugin :guilabel:`Wayland VNC server (PipeWire/XDG Desktop Portal)` is available. To avoid the dialog after each restart, enable the option :guilabel:`Remember the screen sharing approval across restarts` (Veyon 4.11.4 or newer, enabled by default since Veyon 4.12) or pre-authorize the Veyon Server on KDE Plasma 6.3 or newer. Starting with Veyon 4.12 the screen is captured by the Veyon Capture helper: if its log file reports errors from the portal, check that ``systemd-run`` is available for systems with xdg-desktop-portal older than 1.20.

Veyon Server crashes with XIO or XCB errors on Linux
----------------------------------------------------

There are known issues with specific KDE and Qt versions on Linux causing the Veyon Server to crash. This affects several other VNC server implementations as well. If you're affected by such crashes consider upgrading KDE/Qt. As a last resort you can disable the X Damage extension in the VNC server configuration. This will however decrease overall performance and increase the CPU load.

Some features such as starting apps or opening websites do not work
-------------------------------------------------------------------

It has been reported that problems arise if the username and the computer name are identical. When logging in a user called ``student`` on a computer with the hostname ``student``, some features will fail to start when the user session is being controlled via Veyon Master.

.. index:: Add-ons, Plugins

Add-ons or plugins are not loaded after an update
-------------------------------------------------

Starting with Veyon 4.11.5 add-ons and plugins are only loaded if they have been built for exactly the same Veyon version (e.g. 4.11.6) as the installed Veyon. Otherwise the log files contain messages such as *"plugin … is incompatible with this Veyon version and was not loaded"* and the corresponding features or configuration pages are missing. Therefore always update the add-ons together with Veyon to the matching version.

Veyon CLI crashes when exiting on Windows
-----------------------------------------

In Veyon 4.11.5 ``veyon-cli`` and ``veyon-wcli`` crash when exiting (exit code ``0xC0000005``) on Windows. This can make scripts and software distribution tools report failures although the command itself was executed successfully. The problem is fixed in Veyon 4.11.6.
