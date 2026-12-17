.. _EntraIdConnector:

Entra ID Connector
==================

General
-------

The Veyon Entra ID Connector add-on extends Veyon Master to read devices and their location from an Entra ID instance. Once set up, computers and locations no longer have to be maintained in the builtin network object directory. A previously configured LDAP/ActiveDirectory integration can be replaced with the Entra ID connector after migrating an On Premise ActiveDirectory to Entra ID in the Azure cloud.


Initial setup
-------------

First of all the Veyon Add-ons package needs to be installed. Make sure to download and install the version corresponding to your Veyon installation, i.e. the version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.12.0 requires Veyon Add-ons 4.12.0). Please refer to :ref:`DeployingAddons` for further information.

After the installation has completed, you'll see some new configuration pages in the Veyon Configurator program. One of them is called :guilabel:`Entra ID Connector` and allows to set up the add-on:

.. figure:: images/entra-id-configuration.png
   :alt: Veyon Configurator page "Entra ID Connector" with the sections "Basic settings", "Filters", "Devices" and "Locations"
   :class: image-drop-shadow
   :align: center

   Entra ID Connector configuration page

App registration
----------------

In order to fill the required fields, the connector has to be registered in your Entra ID instance first. For doing so open a web browser and nagivate to the Entra ID management area in the Azure Portal. Here you can register the Veyon Entra ID Connector as an application:

.. figure:: images/entra-id-azure-portal-app-reg-1.png
   :alt: Azure Portal page "App registrations" with the menu item "App registrations" (1) and the button "New registration" (2) highlighted
   :class: image-drop-shadow
   :align: center

   App registration of the Veyon Entra ID Connector – Step 1

Clicking :guilabel:`New registration` opens a new dialog where you have to enter a suitable name, e.g. *Veyon Entra ID Connector* and click on :guilabel:`Register`:

.. figure:: images/entra-id-azure-portal-app-reg-2.png
   :alt: Azure Portal form "Register an application" with the name field (1) and the button "Register" (2) highlighted
   :class: image-drop-shadow
   :align: center

   App registration of the Veyon Entra ID Connector – Step 2

After the app has been registered, you can already see the required IDs in the :guilabel:`Overview` page. Copy the *Application (client) ID* and *Directory (tenant) ID* to the fields :guilabel:`Application (client) ID` and :guilabel:`Tenant ID` in the Veyon Configurator:

.. figure:: images/entra-id-azure-portal-app-reg-3.png
   :alt: Overview page of the registered app with the application (client) ID and the directory (tenant) ID highlighted
   :class: image-drop-shadow
   :align: center

   App registration of the Veyon Entra ID Connector – Step 3

Client secrets
--------------

Next, the client secret or certificate must be configured with which the Entra ID Connector can authenticate itself to the Azure cloud. Open the :guilabel:`Certificates & secrets` page and click on :guilabel:`New client secret`. Give the secret a name and specify when it will expire. Do not choose a too short period as you have to create a new secret and reconfigure Veyon everytime a client secret has expired:

.. figure:: images/entra-id-azure-portal-client-secrets-1.png
   :alt: Azure Portal page "Certificates & secrets" (1) with the link "New client secret" (2), the description and expiry fields (3) and the button "Add" (4) highlighted
   :class: image-drop-shadow
   :align: center

   Create client secret for the Veyon Entra ID Connector – Step 1

After the client secret has been created, you have to copy its value to the :guilabel:`Client secret` field in the Veyon Configurator.

.. figure:: images/entra-id-azure-portal-client-secrets-2.png
   :alt: List of client secrets with the value of the new secret highlighted
   :class: image-drop-shadow
   :align: center

   Create client secret for the Veyon Entra ID Connector – Step 2

.. important:: The client secret value has to be copied immediately since it is only shown once directly after creating the client secret. If you forgot to copy it, you have to delete the secret and create a new one.

You can now verify that the tenant ID, application ID and client secret are correct by clicking on the :guilabel:`Test access` button.

.. note:: Up to Veyon Add-ons 4.11.5 client secrets containing special characters (e.g. ``+`` or ``&``) were transmitted incorrectly so that no access token could be obtained. Starting with Veyon Add-ons 4.11.6 such secrets work as well.

.. hint:: A good alternative to client secrets are client certificates, which can be valid for a longer period and can't be used without the private key.

To use a client certificate, upload the certificate in the :guilabel:`Certificates & secrets` page of the app registration, change the :guilabel:`Client credential type` to :guilabel:`Client certificate with private key file` and enter the :guilabel:`Client certificate path`. The file has to be in PEM format and contain both the certificate and the unencrypted private key. Starting with Veyon Add-ons 4.12 you can click :guilabel:`Import` to store the private key in the secret store of the computer instead; the file can be deleted afterwards. An imported key takes precedence over the certificate file.

.. _EntraIdCredentials:

Credentials in Veyon 4.12
+++++++++++++++++++++++++

Starting with Veyon 4.12 the client secret and an imported private key are kept in the secret store of each computer (see :ref:`SecuritySecretStore`) instead of the configuration:

* The fields show the state of the secret instead of its value; changing it requires administrator privileges. A client secret configured with an earlier version is moved into the secret store automatically. Since earlier configuration exports and group policies contain the client secret in a form which can be decrypted with the public default key, create a new client secret after the upgrade and delete the old one in the Azure Portal.
* Veyon Master and the Veyon Server don't read the credentials themselves but query Entra ID through the local Veyon Service (see :ref:`RefDirectoryAccess`). Therefore the Veyon Service must be running on every computer with Veyon Master, and the access control must allow access to the own computer.
* Distribute the credentials to the other computers with ``veyon-cli config export --include-secrets`` and ``veyon-cli config import --include-secrets``. A plain configuration export doesn't contain them.
* The license of the add-on is checked where the directory is queried, i.e. in the Veyon Service.

If Entra ID can't be queried, Veyon Master shows an error instead of the devices, and access control rules which need the groups of a user deny the access (see :ref:`AccessControlRules`). Access control rules match Entra ID groups by their display name, which is not unique. Restrict the groups used by Veyon with the :guilabel:`User groups filter`, e.g. ``securityEnabled eq true``, so that only groups managed by administrators are taken into account.

Further settings
----------------

The following additional settings are available in the :guilabel:`Basic settings` section:

Domain name
    The primary domain name of your Entra ID instance (e.g. ``example.org``). It is appended to user names without a domain part, e.g. when querying the groups of a user.

Request timeout
    The maximum time to wait for a response from Microsoft Graph. This setting is only shown in the :guilabel:`Advanced` view mode.

    **Default:** *10 s*

Query limit
    The maximum number of objects returned per result page. Starting with Veyon Add-ons 4.11.6 all result pages are loaded, i.e. all objects are read regardless of this setting. Up to Veyon Add-ons 4.11.5 each query returned at most 300 objects (the default value), so larger directories were displayed incompletely. This setting is only shown in the :guilabel:`Advanced` view mode.

    **Default:** *300*

The :guilabel:`Open query console` button opens a dialog for running arbitrary Microsoft Graph queries with the configured credentials, which helps developing filters and checking attributes.

The access token is obtained with the first query. Starting with Veyon Add-ons 4.11.6 it is renewed automatically before it expires, so Veyon Master can be run for a long time without losing access to Entra ID.

API permissions
---------------

The last important task is to set up the permissions for the registered app so that the Entra ID Connector can read the required information from Entra ID. Navigate to the :guilabel:`API permissions` page, click on the :guilabel:`Add a permission` button and select :guilabel:`Microsoft Graph`:

.. figure:: images/entra-id-azure-portal-app-permissions-1.png
   :alt: Azure Portal page "API permissions" (1) with the link "Add a permission" (2) and the API "Microsoft Graph" (3) highlighted
   :class: image-drop-shadow
   :align: center

   Set up permissions for the Veyon Entra ID Connector – Step 1

Now the actual permissions have to be selected. Select :guilabel:`Application permissions`, search for the ``Device.Read.All`` permission and check it:

.. figure:: images/entra-id-azure-portal-app-permissions-2.png
   :alt: Panel "Request API permissions" with "Application permissions" (1), the search term "device.read.all" (2) and the permission "Device.Read.All" (3) highlighted
   :class: image-drop-shadow
   :align: center

   Set up permissions for the Veyon Entra ID Connector – Step 2

Repeat this step for the permissions ``Group.Read.All``, ``GroupMember.Read.All`` and ``User.Read.All``. If your devices are managed via Microsoft Intune and MAC addresses should be read from Intune, also add the ``DeviceManagementManagedDevices.Read.All`` permission. If you want to use *Class teams* or *Class groups* as locations (location mapping mode :guilabel:`Use groups of users with associated Intune devices`), the ``Member.Read.Hidden`` permission is required as well. After checking all required permissions, click on :guilabel:`Add permissions`.

The last step is to grant admin consent for these permissions. This can easily be done by clicking on :guilabel:`Grant admin consent for <YOUR-ORGANIZATION>`:

.. figure:: images/entra-id-azure-portal-app-permissions-3.png
   :alt: Page "API permissions" with the link "Grant admin consent" (1) and the button "Yes" of the confirmation prompt (2) highlighted
   :class: image-drop-shadow
   :align: center

   Set up permissions for the Veyon Entra ID Connector – Step 3

Filters
-------

Filters make it possible to read out only certain objects (devices, users and groups) and make them available for Veyon. This depends largely on how the objects are structured in your Entra ID instance and which of them are required for Veyon. If, for example, security groups are used as locations (rooms), the :guilabel:`Device groups filter` can be adjusted accordingly so that only groups starting with ``Room`` are used as locations. In that case a suitable filter would be ``startsWith(displayName, 'Room')``.

See `Operators and functions supported in filter expressions <https://learn.microsoft.com/en-US/graph/filter-query-parameter?tabs=http#operators-and-functions-supported-in-filter-expressions>`_ for further information.

Devices
-------

In this section you can configure how certain device properties are retrieved. While the display name is always used as computer name, both hostname and the MAC address can be determined in different ways.

Hostname source
	If all device names match the hostnames and can be resolved to IP addresses using an internal DNS server (BIND, AD DS etc.) you can keep the default option :guilabel:`Device name (default)`. You should not rely on legacy name resolution protocols such as NetBIOS. You can easily verify this by running ``nslookup <HOSTNAME>``. If the device names can't be resolved by a DNS server in your network, it's recommended to either resolve them via `multicast DNS <https://en.wikipedia.org/wiki/Multicast_DNS>`_ or store the actual hostname or host address in a custom :guilabel:`Hostname attribute`. The options :guilabel:`Device name with multicast DNS suffix (.local)` and :guilabel:`Intune device name with multicast DNS suffix (.local)` append the suffix ``.local`` to the name. The options :guilabel:`Intune device name` and :guilabel:`Intune device name with multicast DNS suffix (.local)` only work with the location mapping mode :guilabel:`Use groups of users with associated Intune devices`.

MAC address source
	Veyon uses MAC addresses for powering on computers via `Wake-on-LAN <https://en.wikipedia.org/wiki/Wake-on-LAN>`_. If you want to take advantage of this feature you can populate each device's MAC addresses in a certain (extension) attribute and enter the name of this attribute in the :guilabel:`MAC address attribute` field. If your devices are managed via Microsoft Intune you can also change the setting to use the Ethernet or Wi-Fi MAC addresses stored in Intune. Depending on the selected option, only the Ethernet or Wi-Fi MAC addresses are read or one of them while the first one is prioritized (i.e. the 2nd address only used if the 1st address is empty). Don't forget to add the ``DeviceManagementManagedDevices.Read.All`` API permission.

Locations
---------

In Veyon all computers are grouped into locations (rooms). To properly group the devices read from Entra ID, a suitable mapping mode needs to be chosen:

Use device groups
	Select this mode if your devices belong to (security) groups which correspond to locations. This is the default and most preferred way since in Entra ID it's quite easy to create groups for each room and add the devices to the corresponding groups. Most likely you will have to configure a suitable :guilabel:`Device groups filter` in the :guilabel:`Filters` section such that only these groups (e.g. starting with name ``Room``) are displayed as locations. Optionally you can configure the name of the :guilabel:`Group attribute to use as location name`. Per default the group's display name is used.

Use location attribute of device
	 As an alternative to location-based groups, the location of each computer can also be stored in an (extension) attribute. In this case, the name of this attribute must be specified as :guilabel:`Device location attribute`.

Extract from hostname via regular expression
	If the hostnames contain the room or location name, you can let Entra ID Connector extract the location name. This is done by applying a regular expression on the hostnames. The first capture group of the regular expression is then used as location / computer name.

	For example, if the hostnames have the format ``r<ROOM-NUMBER>-c<COMPUTER-NUMBER>`` (e.g. ``r101-c01.example.org``), you can use the following regular expression to extract the location name:

	``([^-]*)-.*``

	The first capture (in braces) captures everything until the first minus sign, so the location displayed in Veyon Master will be ``r101``.

	Please refer to the `Wikipedia article on regular expressions <https://en.wikipedia.org/wiki/Regular_expression>`_ for more information on the concept, syntax and available pattern options.

Use groups of users with associated Intune devices
	This mode allows using groups representing classes/courses rather than device groups. Veyon then reads all user groups based on the configured :guilabel:`User groups filter` and uses them as locations. Then for each group, all members (based on :guilabel:`Users filter`) and their user principal names (UPNs) are queried. Finally all managed (Intune) devices associated with the respective UPN are assigned to the location representing the course/class.

Starting with Veyon Add-ons 4.11.6, devices without a location (e.g. empty attribute or no match of the regular expression) are shown in the location *Unknown location* in the modes :guilabel:`Use location attribute of device` and :guilabel:`Extract from hostname via regular expression`.

.. important:: When querying members of user groups with the ``HiddenMembership`` property (affects all Class teams and Class Groups), make sure the ``Member.Read.Hidden`` permission has been granted as part of the app registration.

Completion
----------

Finally, the network object directory backend needs to be changed to *Entra ID (read devices from Entra ID directory)* so that Veyon Master actually uses the Entra ID Connector add-on.

.. figure:: images/entra-id-backend.png
   :alt: Veyon Configurator page "General" with the network object directory backend set to "Entra ID"
   :class: image-drop-shadow
   :align: center

   Change network object directory backend to Entra ID Connector

Now you can start Veyon Master and should see the locations and computers from your Entra ID directory.

Additionally the user groups backend can be changed to *Entra ID (read users and groups from Entra ID directory)* in order to use Entra ID groups e.g. for access control.

Without a valid license, the Entra ID Connector works in demo mode: 5 minutes after Veyon Master has been started, no more computers are shown and a corresponding message is displayed. The user groups backend stops working 5 minutes after its first use.

.. important:: Due to limitations in the Windows SSP authentication API, it's **not** possible to use Veyon's *logon authentication* with cloud-only Entra ID accounts. Please use *key file authentication* instead or make sure the accounts including password hashes are synced to an On Premise Active Directory.
