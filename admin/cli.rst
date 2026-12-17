.. index:: Command line interface, Command line tool, Command line, CLI, Veyon CLI

.. _CommandLineInterface:

Command line interface
======================

For administrative tasks, the *Veyon Configurator* and the command line tool *Veyon CLI* are available. The program can be started via the command ``veyon-cli`` in the command line. On Windows there's an additional non-console version ``veyon-wcli`` which allows automating tasks without irritating command line window popups. If the :envvar:`$PATH` (Linux) or :envvar:`%PATH%` (Windows) environment variable does not contain the Veyon installation directory, you must first change to the installation directory or prepend the directory to the program name.

If the program is called with the ``help`` parameter, a list of all available modules is displayed. The list can vary depending on the installed Veyon plugins:

.. code-block:: none

    $ veyon-cli help
    Available modules:
        authkeys - Commands for managing authentication keys
        config - Commands for managing the configuration of Veyon
        feature - Commands for controlling features
        ldap - Commands for configuring and testing LDAP/AD integration
        networkobjects - Commands for managing the builtin network object directory
        plugin - Commands for managing plugins
        power - Commands for controlling power status of computers
        remoteaccess - Remote view or control a computer
        service - Commands for configuring and controlling Veyon Service
        shell - Commands for shell functionalities
        tls - Commands for TLS connection security
        webapi - Commands for running the WebAPI server

Each CLI module supports the ``help`` command, so that a list of all available commands can be displayed for each module. Sample output for the ``config`` module:

.. code-block:: none

    $ veyon-cli config help
    Available commands:
        clear - Clear system-wide Veyon configuration and all stored secrets except host keys, CA keys and the pre-migration backup
        export - Export configuration to given file (secrets with --include-secrets [--kdf scrypt|argon2id] [--passphrase-file FILE])
        export-premigration - Export the configuration saved before the migration of legacy passwords (for downgrades, contains these passwords)
        get - Read and output configuration value for given key
        import - Import configuration from given file (secrets with --include-secrets [--passphrase-file FILE])
        list - List all configuration keys and values
        set - Write given value to given configuration key
        unset - Unset (remove) given configuration key
        upgrade - Upgrade and save configuration of program and plugins

For some modules the ``help`` command can be supplied with a command name as an additional argument to get specific help for a command:

.. code-block:: none

    $ veyon-cli remoteaccess help control

    remoteaccess control <host>

Authentication key management
-----------------------------

The ``authkeys`` module allows the management of authentication keys so that common operations such as importing an authentication key or assigning a user group can be automated easily.

.. note:: The ``<KEY>`` parameter always refers to a key name consisting of a name identifier and a type, e.g. ``teacher/public``. A name identifier must consist of letters only. The type has to be either ``private`` or ``public``.

.. describe:: create <NAME>

    This command creates a authentication key pair with name <NAME> and saves private and public key to the configured key directories. The parameter must be a name for the key, which may only contain letters.

.. describe:: delete <KEY>

    This command deletes the authentication key <KEY> from the configured key directory. Please note that a key can't be recovered once it has been deleted.

.. describe:: export <KEY> [<FILE>]

    This command exports the <KEY> to <FILE> authentication key. If <FILE> is not specified a name will be constructed from name and type of <KEY>.

.. describe:: extract <KEY>

    This command extracts the public key part from the private key <KEY> and saves it as the associated public key. When setting up another master computer, it is therefore sufficient to transfer the private key only. The public key can then be extracted.

.. describe:: import <KEY> [<FILE>]

    This command imports the authentication key <KEY> from <FILE>. If <FILE> is not specified a name will be constructed from name and type of <KEY>.

.. describe:: list [details]

    This command lists all available authentication keys in the configured key directory. If the ``details`` option is specified a table with key details will be displayed instead. Some details might be missing if a key is not accessible e.g. due to the lack of read permissions.

.. describe:: setaccessgroup <KEY> <ACCESS GROUP>

    This command adjusts file access permissions to <KEY> so that only the user group <ACCESS GROUP> has read access to it.

    .. note:: Starting with Veyon 4.11.5 private keys created or imported on Windows are only readable for the user who created or imported them and for administrators. Use this command to grant read access to the private key to the users of Veyon Master (e.g. teachers):

        .. code-block:: none

            veyon-cli authkeys setaccessgroup teacher/private Teachers


.. _ConfigurationManagement:

Configuration management
------------------------

.. index:: Configuration key

The local Veyon configuration can be managed using the ``config`` module. Both the complete configuration as individual configuration keys can be read or written.

.. describe:: clear

    This command resets the entire local configuration by deleting all configuration keys. Use this command to recreate a defined state without old settings before importing a configuration. Starting with Veyon 4.12 it also removes the stored secrets of the plugins (e.g. the LDAP bind password). Everything connection security stores is kept: the host key, the enrollment token, the keys, issue log and requests of a certificate authority, and the backup of the configuration before the migration of passwords.

.. describe:: export

    This command exports the local configuration to a file. The name of the destination file must be specified as an additional parameter:

    .. code-block:: none

        veyon-cli config export myconfig.json

    Starting with Veyon 4.12 the exported configuration contains no passwords, only references to the secret store (see :ref:`SecuritySecretStore`). With ``--include-secrets`` the secrets referenced by the configuration (e.g. the LDAP bind password) are added in encrypted form. The command asks for a passphrase of at least 12 characters or reads it from the first line of the file given with ``--passphrase-file``. ``--kdf argon2id`` uses the key derivation function Argon2id instead of the default scrypt; such files can only be imported on computers with OpenSSL 3.2 or newer. Host keys and CA keys are never exported. The enrollment token of an imported trust bundle is exported as well, so treat such a file like the trust bundle. Exporting secrets requires administrator privileges.

    .. code-block:: none

        veyon-cli config export myconfig.json --include-secrets --passphrase-file passphrase.txt

.. describe:: import

    This command imports a previously exported configuration file into the local configuration. The name of the configuration file to be imported must be specified as an additional argument:

    .. code-block:: none

        veyon-cli config import myconfig.json

    Encrypted secrets contained in the file are only imported with ``--include-secrets`` (optionally ``--passphrase-file FILE``); otherwise they are skipped with a notice. Importing secrets requires administrator privileges. A configuration file of an older Veyon version with encrypted passwords can only be imported with administrator privileges; the passwords are then moved to the secret store.

.. describe:: export-premigration

    This command exports the configuration saved before the passwords were moved to the secret store during the upgrade to Veyon 4.12. The file contains these passwords and is only needed for a downgrade to Veyon 4.11 (see :ref:`UpgradeTo412`).

.. describe:: list [defaults | types]

    This command shows a list of all configuration keys and their corresponding values. This way you can get the names of the configuration keys in order to read or write them individually via the ``get`` or ``set`` commands. When additionally specifying ``defaults`` the default value for each configuration key is printed instead of the actual configured value. Alternatively the data types of the configuration keys can be inspected by specifying ``types``.

.. describe:: get

    This command allows reading a single configuration key. The name of the key must be supplied as a parameter.

    .. code-block:: none

        veyon-cli config get Network/VeyonServerPort

.. describe:: set

    This command can be used to write a single configuration key. The name of the key and the desired value must be passed as additional arguments:

    .. code-block:: none

        veyon-cli config set Network/VeyonServerPort 12345
        veyon-cli config set Service/Autostart true
        veyon-cli config set UI/Language de_DE

    Optionally the type of the value can be specified as a third argument: ``json`` (JSON array) or ``list`` (list of values separated by ``;``). Without this argument the type of the configuration key is used.

    Starting with Veyon 4.12 passwords are stored in the secret store instead of the configuration. For secret keys such as ``LDAP/BindPassword`` omit the value: the command then asks for it without echo. A value given on the command line is accepted with a warning, as other processes can see it and it can end up in shell histories and logs. Writing secrets requires administrator privileges.

    .. code-block:: none

        veyon-cli config set LDAP/BindPassword

.. describe:: unset

    With this command a single configuration key can be deleted, i.e. Veyon then uses the internal default value. The name of the key must be passed as an additional argument:

    .. code-block:: none

        veyon-cli config unset Directories/Screenshots

.. _CLIConfigUpgrade:

.. describe:: upgrade

    With this command the configuration of Veyon and all plugins can be updated and saved. This may be necessary if settings or configuration formats have changed due to program or plugin updates. Starting with Veyon 4.11.1 all required upgrade steps are performed even when upgrading across several versions at once.


Feature control
---------------

.. index:: Feature control, List features

The ``feature`` module provides commands for querying available features and controlling them on remote computers.

.. describe:: list

    Displays a list with the names of all available features.

.. describe:: show

    Displays a table with detailed information about all available features. This information include a description, the UID, the name of the plugin providing the respective feature and some other implementation-related details.

.. describe:: start <HOST ADDRESS> <FEATURE> [<ARGUMENTS>]

    Starts the specified feature on the specified host by connecting to the Veyon Server running remotely. The feature can be specified by name or UID. Use the ``show`` command to see all available features. Depending on the feature, additional arguments (such as the text message to display) encoded as a single JSON string have to be specified. Please refer to the developer documentation for more information

    .. code-block:: none

        veyon-cli feature start 192.168.1.2 ScreenLock
        veyon-cli feature start 192.168.1.2 TextMessage "{\"text\":\"Test message\"}"

.. describe:: stop <HOST ADDRESS> <FEATURE>

    Stops the specified feature on the specified host by connecting to the Veyon Server running remotely. The feature can be specified by name or UID. Use the ``show`` command to see all available features.

    .. code-block:: none

        veyon-cli feature stop 192.168.1.2 ScreenLock

LDAP
----

The commands available in the ``ldap`` module are documented in section :ref:`LDAPCLI` in chapter :ref:`LDAP`.

.. _CLINetworkObjectDirectory:

Network object directory
------------------------

As described in the section :ref:`ConfLocationsAndComputers`, Veyon provides a built-in network object directory that can be used when no LDAP server is available. This network object directory can be managed in the Veyon Configurator as well as on the command line. Certain operations such as CSV import are currently only available on the command line. For most commands, a detailed description with examples is available in the command-specific help. The following commands can be used in the ``networkobjects`` module:

.. describe:: add <TYPE> <NAME> [<HOST ADDRESS> <MAC ADDRESS> <PARENT>]

    This command adds an object, where ``<TYPE>`` can be ``location`` or ``computer``. ``<PARENT>`` can be specified as name or UUID.

.. describe:: clear

    This command resets the entire network object directory, i.e. all locations and computers are removed. This operation is particularly useful before any automated import.

.. describe:: dump [<OBJECT>]

    This command outputs the complete network object directory or only the specified object as a flat table. Each property such as object UID, type or name is displayed as a separate column.

.. describe:: export <FILE> [location <LOCATION>] [format <FORMAT-STRING-WITH-VARIABLES>]

    This command can be used to export either the complete network object directory or only the specified location to a text file. The formatting can be controlled via a format string containing placeholder variables. This allows generating CSV file easily. Valid variables are ``%type%``, ``%name%``, ``%host%``, ``%mac%`` and ``%location%``. Various examples are given in the command help (``veyon-cli networkobjects help export``).

.. note:: When using this command in batch files or through scheduled tasks on Windows make sure to properly escape the percent sign, i.e. use ``%%type%%`` instead of ``%type%``. Otherwise the individual parts of the format strings will be treated as environment variables and substituted with empty strings in most cases. This will lead to unexpected parse errors.

.. describe:: import <FILE> [location <LOCATION>] [format <FORMAT-STRING-WITH-VARIABLES>] [regex <REGULAR-EXPRESSION-WITH-VARIABLES>]

    This command can be used to import a text file into the network object directory. The processing of the input data can be controlled via a format string or a regular expression containing placeholder variables. This way both CSV files and other types of structured data can be imported. Valid variables are ``%type%``, ``%name%``, ``%host%``, ``%mac%`` and ``%location%``. Various examples are given in the command help (``veyon-cli networkobjects help import``).

.. note:: When using this command in batch files or through scheduled tasks on Windows make sure to properly escape the percent sign, i.e. use ``%%type%%`` instead of ``%type%``. Otherwise the individual parts of the format strings will be treated as environment variables and substituted with empty strings in most cases. This will lead to unexpected parse errors.

.. describe:: list [<LOCATION>]

    This command prints the complete network object directory or only the specified location as a formatted list. Unlike the ``dump`` command, the hierarchy of locations and computers is represented by appropriate formatting.

.. describe:: remove <OBJECT>

    This command removes the specified object from the directory. OBJECT can be specified by name or UUID. Removing a location will also remove all related computers.


Plugins
-------

.. index:: Plugins, Add-ons

The ``plugin`` module provides information about the installed plugins and add-ons.

.. describe:: list

    This command lists the names of all installed plugins.

.. describe:: show

    This command displays a table with the name, description, version and UID of all installed plugins. Plugins which have not been built for the installed Veyon version are not loaded and therefore not listed.


Power
-----

The ``power`` module allows using power-related functions from the command line.

.. describe:: on <MAC ADDRESS>

    This command broadcasts a Wake-on-LAN (WOL) packet to the network in order to power on the computer with the given MAC address.


Remote access
-------------

The ``remoteaccess`` module provides functions for a graphical remote access to computers. These are the same functions that can be accessed from the Veyon Master. The function provided by the command line tool can be used for example to create an program shortcut for direct access to a specific computer.

.. describe:: control <HOST>

    This command opens a window with the remote control function that can be used to control a remote computer. The computer name or IP address (and optionally the TCP port) must be passed as an argument:

    .. code-block:: none

        veyon-cli remoteaccess control 192.168.1.2

.. describe:: view <HOST>

    This command opens a window with the remote view function to monitor a remote computer. In this mode the screen content is displayed in real time, but interaction with the computer is not possible until the corresponding button on the tool bar has been clicked. The computer or IP address (and optionally the TCP port) has to be passed as an argument:

    .. code-block:: none

        veyon-cli remoteaccess view pc5:5900


Service control
---------------

.. index:: Service control, Service registration

The ``service`` module can be used to control the local Veyon Service.

.. describe:: register

    This command registers the Veyon Service as a service in the operating system so that it is automatically started when the computer boots.

.. describe:: unregister

    This command removes the service registration in the operating system so that the Veyon Service is no longer automatically started at boot time.

.. describe:: start

    This command starts the Veyon Service.

.. describe:: stop

    This command stops the Veyon Service.

.. describe:: restart

    This command restarts the Veyon Service.

.. describe:: status

    This command queries and displays the status of the Veyon Service.


Shell
-----

Simple shell functionalities are provided by the ``shell`` module. If this module is called without further arguments, an interactive mode is started. In this mode, all CLI commands can be entered directly without having to specify and call the ``veyon-cli`` program for each command. The mode can be left by entering the keyword ``exit``.

Furthermore the module can be used for automated processing of commands in a text file in order to implement simple batch processing:

.. describe:: run <FILE>

    This command executes the commands specified in the text file line by line. Operations are executed independently of the result of previous operations, i.e. an error does not lead to termination.


.. index:: TLS commands, Certificate authority commands, veyon-cli tls

.. _CLITls:

TLS connection security
-----------------------

The ``tls`` module manages the connection security described in chapter :ref:`Security`. The commands for the certificate authority are only available on the CA host, except ``ca create`` and ``ca import-key``, which make a computer the CA host. Most commands require administrator privileges.

All ``tls`` commands return the following exit codes:

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Exit code
    - Meaning
  * - ``0``
    - Success
  * - ``1``
    - Error (details are printed)
  * - ``2``
    - Invalid arguments
  * - ``3``
    - Insufficient privileges
  * - ``4``
    - This computer is not the CA host
  * - ``5``
    - Computer or enrollment server not reachable

Passphrases are read from the terminal without echo or from the first line of a file given with ``--passphrase-file``, which may only be accessible to its owner.

Commands for every computer
+++++++++++++++++++++++++++

.. describe:: check

    Checks the certificate of this computer, the TLS settings, the trust anchors and whether the own Veyon Server uses this computer's certificate. Without administrator privileges the host key can't be checked. Exits with ``1`` if errors were found.

.. describe:: enroll

    Requests this computer's certificate from the enrollment server (``TLS/Enrollment/Url``) now instead of waiting for the Veyon Service; on the CA host it is issued directly. Exits with ``0`` if the certificate has been installed or the request waits for approval, with ``5`` if the enrollment server is not reachable. If the Veyon Service is requesting the certificate at the same time, the command waits up to two minutes.

.. describe:: show <FILE>

    Shows subject, issuer, serial number, validity, names, extended key usage and key fingerprint of each certificate in a PEM or DER file.

.. describe:: fingerprint <FILE>

    Prints the key fingerprint (SHA-256 of the public key) of the first certificate in a PEM or DER file, in the format of ``TLS/PinnedFingerprints``:

    .. code-block:: none

        veyon-cli tls fingerprint /var/lib/veyon/tls/host-cert.pem

.. describe:: pins collect <HOST|LOCATION>... [--accept-new] [--accept-changed] [--expect <HOST>=sha256:<FINGERPRINT>] [--dry-run]

    Connects to the given computers (host names, addresses or locations of the configured directory) with TLS and shows the key of each computer and how it relates to ``TLS/PinnedFingerprints`` (see :ref:`SecurityPins`). Pins are written only with ``--accept-new`` (computers without pin) and/or ``--accept-changed`` (computers whose key differs from their pin). ``--accept-changed`` replaces a pin only if the new key has been reviewed and is given with ``--expect``. ``--dry-run`` shows what would be written. Computers that share a name or a key are reported as conflict and never pinned; computers with a temporary key are never pinned.

    .. code-block:: none

        veyon-cli tls pins collect "Room 1"
        veyon-cli tls pins collect --accept-new "Room 1"
        veyon-cli tls pins collect --accept-changed --expect pc01.school.example=sha256:<FINGERPRINT> pc01.school.example

.. describe:: pins list [--json]

    Lists the configured pins.

.. describe:: pins remove <HOST> | --invalid

    Removes all pins of a computer (this revokes its key) or all entries that can't be parsed.

.. describe:: bundle import <FILE> [--yes]

    Shows the CA certificate (subject and key fingerprint), the enrollment address and the modes of a trust bundle and imports it after confirmation (see :ref:`SecurityTrustBundle`). Use ``--yes`` for unattended use; without a terminal it is required.

Commands for the CA host
++++++++++++++++++++++++

.. describe:: ca create --name <NAME> --backup <FILE> [--organization <ORGANIZATION>] [--url https://<HOST>:<PORT>] [--policy Auto|Approve] [--passphrase-file <FILE>]

    Makes this computer the certificate authority (CA). The CA key is written to the encrypted backup file and verified before anything is stored. Afterwards this computer gets its own certificate, and ``TLS/CaCertificate`` and ``TLS/Enrollment/Url`` are set. Then open the enrollment window and create the trust bundle. If the configuration could not be saved, running the command again completes it.

    .. code-block:: none

        veyon-cli tls ca create --name "Example School" --backup /media/usb/veyon-ca-backup.json
        veyon-cli tls enrollment open --hours 24
        veyon-cli tls bundle create --out veyon-trust-bundle.json

.. describe:: ca show [--json]

    Shows the CA, the result of the CA key check, the backup state, an incomplete issue log and the key-theft alarms with the commands to handle them. Exits with ``1`` while alarms exist or the CA key doesn't match, so it can be used for monitoring.

.. describe:: ca acknowledge-alarm <SERIAL>

    Removes a key-theft alarm once the computer has been checked (see :ref:`SecurityKeyTheftAlarm`).

.. describe:: ca export-key <FILE> [--with-issue-log] [--passphrase-file <FILE>]

    Writes and verifies a further encrypted backup of the CA key, optionally with the issue log.

.. describe:: ca import-key <FILE> [--passphrase-file <FILE>]

    Restores a CA backup on a computer without CA (see :ref:`SecurityCaBackup`).

.. describe:: bundle create [--out <FILE>] [--with-modes]

    Writes the trust bundle for the current enrollment window (default file name ``veyon-trust-bundle.json``), readable for the current user only. ``--with-modes`` adds the TLS modes of this computer.

.. describe:: enrollment open [--hours 1-168] | close | status

    Opens the enrollment window (default 24 hours), closes it or shows its state. Opening and closing invalidates the trust bundles created before.

.. describe:: policy show | set Auto|Approve|Closed

    Shows or sets the enrollment policy (see :ref:`SecurityPolicies`).

.. describe:: token revoke-all

    Makes every trust bundle created so far useless for enrollment.

.. describe:: requests list [--all] | approve <NUMBER> [--dns <NAME>]... [--ip <ADDRESS>]... | deny <NUMBER>

    Lists the waiting enrollment requests (with ``--all`` also issued, denied and expired ones), approves or denies a request. ``--dns`` and ``--ip`` replace the names of the certificate.

.. describe:: issued list [--state issued|superseded|revoked] [--csv] | compact <NAME> [--revoke-unexpired]

    Lists the issued certificates. ``compact`` removes the superseded certificates of a computer from the issue log; ``--revoke-unexpired`` adds those that are still valid to ``TLS/RevokedSerials``.

.. describe:: reset-host <NAME>

    Issues the next certificate request for this name within 24 hours without approval, e.g. after reinstalling the computer. The request still needs an open enrollment window, a policy other than ``Closed`` and a current trust bundle on the computer, and the computer must be known from the directory (see :ref:`requesting a new certificate <SecurityNewCertificate>`).

.. describe:: revoke <SERIAL|NAME>

    Revokes a certificate or all certificates of a computer and adds them to ``TLS/RevokedSerials``. Distribute the configuration afterwards (see :ref:`SecurityRevocation`).


.. index:: WebAPI server

WebAPI
------

The ``webapi`` module is provided by the WebAPI plugin (see :ref:`developer documentation <WebAPI>`).

.. describe:: runserver

    This command runs the WebAPI server in the foreground with the configured settings until the program is terminated.

.. describe:: help [runserver]

    Starting with Veyon 4.11.5 this command displays help for the ``runserver`` command.
