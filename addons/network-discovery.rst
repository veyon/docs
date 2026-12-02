.. _NetworkDiscovery:

Network Discovery
=================

General
-------

The Veyon Network Discovery add-on extends Veyon Master to scan configured networks for computers running one or multiple Veyon Server instances. All discovered computers and RDP sessions show up instantly in the Locations & computers panel. Once set up, computers and locations no longer have to be maintained in the builtin network object directory nor does the LDAP/ActiveDirectory integration have to be configured. Last but not least, the add-on is perfectly suited for DHCP-based networks where the IP addresses of the computers are constantly changing.


Initial setup
-------------

First of all the Veyon Add-ons package needs to be installed. Make sure to download and install the version corresponding to your Veyon installation, i.e. the version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.11.6 requires Veyon Add-ons 4.11.6). Please refer to :ref:`DeployingAddons` for further information.

After the installation has completed, you'll see some new configuration pages in the Veyon Configurator program. One of them is called :guilabel:`Network discovery` and allows to set up the add-on:

.. figure:: images/network-discovery-configuration.png
   :alt: Veyon Configurator page "Network discovery" with the sections "Mode", "Network ranges", "Sessions", "Options", "Computer names" and "Locations"
   :class: image-drop-shadow
   :align: center

   Network Discovery configuration page

You can start with the default settings if the subnet of the computer is small enough, i.e. the IPv4 prefix is ``/24`` or the subnet mask is ``255.255.255.0``. For larger subnets it's recommended to change the mode to :guilabel:`Scan network ranges` and add a group with a network range for testing (adopt the IP addresses to your environment):

.. figure:: images/network-discovery-large-subnet-test.png
   :alt: Mode "Scan network ranges" selected and a network range from 10.0.2.10 to 10.0.2.100 entered for the group "Clients"
   :class: image-drop-shadow
   :align: center

   Only scan subnet of larger network

Enter the first and last address of each network range. Alternatively you can enter a subnet in CIDR notation (e.g. ``192.168.1.0/24``) as first address. Network ranges with more than 65536 addresses (i.e. larger than ``/16``) are skipped. In the mode :guilabel:`Scan custom subnet`, subnets larger than ``/16`` are limited to the ``/16`` subnet of the given address.

When scanning the subnets of the local computer, the option :guilabel:`Exclude network interfaces of virtual machines and containers` skips the subnets of virtual network interfaces (e.g. Docker, libvirt, VirtualBox, VMware, Hyper-V default switch or WSL). Loopback, link-local and IPv6 addresses are never scanned.

Besides :guilabel:`Scan all subnets of computer` (default) and :guilabel:`Scan network ranges`, the mode :guilabel:`Scan custom subnet` allows scanning a single subnet entered in CIDR notation. The option :guilabel:`Exclude network interfaces of virtual machines and containers` is available since Veyon Add-ons 4.11.6, disabled by default and only effective in the mode :guilabel:`Scan all subnets of computer`.

Starting with Veyon Add-ons 4.11.6 a network range may contain at most 65536 addresses. Invalid or too large network ranges are highlighted in the table and skipped when scanning (log message ``skipping invalid network range``). If no addresses are left to scan, the log message ``no addresses to scan - please check the network discovery configuration`` is written.

Finally, the network object directory backend needs to be changed to *Network discovery* so that Veyon Master actually uses the Network Discovery add-on.

.. figure:: images/network-discovery-backend.png
   :alt: Veyon Configurator page "General" with the network object directory backend set to "Network discovery"
   :class: image-drop-shadow
   :align: center

   Change network object directory backend to Network Discovery

Now you can start Veyon Master and should see the computers in your network running a Veyon Server. Only computers actually responding with the Veyon protocol are shown, i.e. other services listening on the same port are ignored. Depending on the size of the subnet or network range(s), the initial scan process might take a while (up to 1-2 minutes in the worst case).

Options
-------

After you have configured the desired subnets or network ranges, you can start tweaking the options for scanning computers to decrease the initial scan duration.

In most cases you can increase the number of :guilabel:`parallel scans` up to the maximum of 100. Veyon Master opens the specified number of TCP connections in parallel so make sure to not exhaust the resources of the computer or per-process resource limits set by the operating system.

If all computers are on the same LAN (i.e. ping times of usually less than 1 ms) you can also decrease the :guilabel:`scan timeout` down to the minimum of 100 ms. The timeout applies to establishing the connection as well as to receiving the response of the Veyon Server. Each computer responding within that timeout is shown in Veyon Master.

With a scan timeout of 100 ms and 100 parallel scans Veyon is able to scan up to ``100/0.1s=1000`` computers per second (parallel scans divided by scan timeout in seconds), i.e. a ``/22`` network range with about 1000 addresses is scanned in roughly one second. Using this formula you can easily calculate the ideal settings for your environment such that Veyon Master does not require too long for scanning while still detecting all computers reliably.

The default values are 25 parallel scans and a scan timeout of 1000 ms.

With the :guilabel:`Retain time` setting, computers which are no longer found by a scan (e.g. because of a temporary network problem) remain visible in Veyon Master for the specified time. The default value of *0 s* removes them immediately.

Sessions
--------

One typical use case of the Network Discovery add-on are environments with remote desktop servers running sessions which should be monitored using Veyon. Since these sessions are dynamic, it's hard to use statically configured hosts (even though optional port numbers can be specified). Instead you can simply enable the option :guilabel:`Scan (e.g. remote desktop) sessions on all computers` and specify a limit – typically the maximum number of concurrent sessions on the server. Optionally it's possible to exclude the first session since often it's the local console session of the server at which only administrators log in or the primary login screen is visible.

In the Veyon Configurator these options are labeled :guilabel:`Scan (e.g. remote desktop) sessions on all computers`, :guilabel:`Session scan limit` (default: 32, maximum: 99) and :guilabel:`Exclude first (e.g. console) session`. For each discovered computer, the ports following the Veyon Server port (one per session) are scanned additionally. The discovered sessions inherit the address and location of the server.

Computer names
--------------

.. important:: On Windows, legacy WINS resolution via NetBIOS should be disabled to prevent issues where the NetBIOS hostname does not exactly match the DNS hostname (especially since NetBIOS hostnames always consist of uppercase letters only while the actual DNS hostnames usually do not). If NetBIOS is enabled, Network Discovery may obtain randomly changing hostname types (for a certain IP address) from the operating system on each scan/update. This causes constant reconnects to the computers since from the view of Veyon, a different computer has been discovered each time.

Per default Network Discovery tries to perform DNS reverse lookups to determine the hostnames corresponding to the discovered IP addresses. If computers are not known to your DNS servers there are several other ways to achieve human-readable computer names, especially in remote desktop scenarios:

User login name / Full name of user
	Select one of these options to use the login or full name of the logged in user as computer name.

Session client name / Session client address
	Select one of these options to use the name or address of the client (i.e. the workstation or thin client connected to the discovered remote desktop session) as computer name.

Hostname of session host
	Select this option to use the hostname of the remote desktop server (which is hosting the discovered remote desktop session) as computer name.

Environment variable
	Select this option to use the value of a certain environment variable in the user session as computer name. The name of the environment variable has to be specified.

Registry key
	Select this option to use the value of a registry key as computer name. The registry is read in the context of the logged in user so either a key in ``HKEY_CURRENT_USER`` or any other globally readable key can be read from.

.. note:: For all data sources except for :guilabel:`IP address` and :guilabel:`DNS name (reverse lookup)` Network Discovery establishes temporary connections to all discovered computers to obtain the configured property. This slows down the scanning process and slightly increases CPU load on the hosts while being scanned.

Computers whose names can't be resolved are shown with their IP address. Optionally these computers can be excluded from being shown in Veyon Master.

Locations
---------

Depending on the mode, discovered computers are shown in the *Discovered computers* location or in locations named like the configured network ranges groups. However it's possible to use other information to model locations and map discovered computers to them. For this several alternative data sources are available:

Extract from computer names
	See section :ref:`ExtractNamesViaRegEx` for details.

Groups of logged-in users
	Select this option if users are organized in classes/courses and are members of corresponding class/course groups. Then these class/course groups will be used as locations. To only use these specific user groups (and filter out unrelated user groups), you can configure a filter expression. Only groups matching this filter expressions will be displayed as locations.

Environment variable
	Select this option to use the value of a certain environment variable in the user session as location name. The name of the environment variable has to be specified.

Registry key
	Select this option to use the value of a registry key as location name. The registry is read in the context of the logged in user so either a key in ``HKEY_CURRENT_USER`` or any other globally readable key can be read from.

.. _ExtractNamesViaRegEx:

Extracting computer and location names via regular expressions
--------------------------------------------------------------

Depending on the mode, discovered computers are shown in the *Discovered computers* location or in locations named like the configured network ranges groups. However if the hostnames also contain the room or location name, you can let Network Discovery extract the location name and optionally also the displayed computer name from the hostname. This is done by applying a regular expression on the hostnames. The first capture group of the regular expression is then used as location/computer name.

For example, if the hostnames have the format ``r<ROOM-NUMBER>-c<COMPUTER-NUMBER>`` (e.g. ``r101-c01.example.org``), you can change the location data source to :guilabel:`Extract from computer names` and use the following regular expression to extract the location name:

``([^-]*)-.*``

The first capture (in braces) captures everything until the first minus sign, so the location displayed in Veyon Master will be ``r101``.

The same substring extraction is possible for computer names as well (except for :guilabel:`Data source` is set to :guilabel:`IP address`). For the example hostname scheme, a regular expression to extract the computer name (i.e. strip location and domain name) would be:

``[^-]*-.([^.]*)*``

Please refer to the `Wikipedia article on regular expressions <https://en.wikipedia.org/wiki/Regular_expression>`_ for more information on the concept, syntax and available pattern options.

Advanced settings
-----------------

In the :guilabel:`Advanced` view mode several options for fine-tuning the behavior are available:

Property for generating persistent network object IDs
	Per default Veyon calculates unique internal IDs for each network object based on multiple information such as hostname, computer name etc. These IDs are used when saving and loading custom computer positions in Veyon Master. In order to use fixed positions for computers based on their host or computer name (especially if the computer name is configured to equal e.g. the user name), you can choose the corresponding option. When using the computer name, the computer names have to be unique across all locations, otherwise the host address is used for duplicate names.

	.. note:: Since Veyon Add-ons 4.11.6 the persistent IDs are generated differently to avoid duplicate IDs. Custom computer positions saved with previous versions may therefore have to be arranged again.

Data retrieval timeout
	This setting influences the maximum time Network Discovery waits to obtain the computer name via DNS or to query certain session-related characteristics from a remote computer.

	**Default:** *5000 ms*

Command line interface
----------------------

The CLI module ``networkdiscovery`` allows scanning for computers at the command line:

.. describe:: scan [<SUBNET>] [details]

    This command scans either all subnets of the local host or the specified subnet (in CIDR notation, e.g. ``192.168.1.0/24``) for computers running the Veyon Server. With the ``details`` argument, name, address, port and locations of all discovered computers are printed. The arguments can be specified in any order.

.. note:: The ``scan`` command requires a valid license. Without a subnet argument, the subnets of the local host are scanned independent of the configured mode.

Demo mode
---------

Without a valid license, Network Discovery works in demo mode: 5 minutes after Veyon Master has been started, the discovered computers are removed, no more scans are performed and a corresponding message is shown. With a valid license, at most the number of computers covered by the license is shown.
