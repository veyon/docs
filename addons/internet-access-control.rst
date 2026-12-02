.. _InternetAccessControl:

Internet Access Control
=======================

General
-------

The Veyon Internet Access Control add-on allows blocking the access to the Internet for the whole class or individual computers in situations such as exams. Alternatively the Internet access can be restricted to a list of allowed websites. The Internet access is blocked client-side by using mechanisms provided by the different backends.


Initial setup
-------------

First of all the Veyon Add-ons package needs to be installed. Make sure to download and install the version corresponding to your Veyon installation, i.e. the version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.11.6 requires Veyon Add-ons 4.11.6). Please refer to :ref:`DeployingAddons` for further information.

After the installation has completed, you'll see some new configuration pages in the Veyon Configurator program. One of them is called :guilabel:`Internet access control` and allows to set up the add-on:

.. figure:: images/internet-access-control-configuration.png
   :alt: Veyon Configurator page "Internet access control" with the backend selection and the backend settings
   :class: image-drop-shadow
   :align: center

   Internet Access Control configuration page

In most cases you can leave the default settings and continue with deploying the add-on to the student computers.

.. important:: If you make changes to the configuration, remember to always deploy the updated configuration to the student computers! Only the client-side settings affect the way the Internet access is blocked on the clients.

Now you can start Veyon Master and can click the :guilabel:`Internet access` button to open the menu with the following items:

Restrict internet access
    Opens the :guilabel:`Allowed websites` dialog. After confirming the list, the users on the selected computer(s) can only access the listed websites. See :ref:`IACRestrict` for details.

Block internet access
    Completely blocks the Internet access. Afterwards the users on the selected computer(s) no longer should be able to open a website on the Internet. If they still are, please check the settings and possibly try another blocking mode or backend.

Restore internet access
    Removes all blocks and restrictions so that the Internet can be accessed as usual again.

.. note:: Restoring the Internet access is always possible, even if the license is no longer valid or covers fewer computers than currently restricted.

Blocking and restricting the Internet access is refused with a corresponding message if Veyon Master displays more computers than covered by the license. All computers shown in Veyon Master are counted, not only the selected ones.

.. _IACRestrict:

Restricting access to allowed websites
--------------------------------------

The list of allowed websites is stored per user in the Veyon Master settings, i.e. each teacher maintains an own list which is offered again the next time. Enter the domain names of the websites (e.g. ``www.example.org``). A leading ``http://`` or ``https://`` is removed automatically and invalid entries are ignored.

The menu item :guilabel:`Restrict internet access` is only available if the configured backend supports restrictions:

* System firewall: only in the mode :guilabel:`Block all outbound traffic to non-local subnets`
* Routing table: always
* Proxy redirection: always

The firewall and routing table backends resolve the domain names to IP addresses at the time the restriction is activated. The routing table backend automatically adds routes to the configured DNS servers so that name resolution keeps working. Since only the listed host names are resolved, wildcards such as ``*.example.org`` are not supported. Websites loading resources from other servers or CDNs therefore may require these servers to be listed as well.

Only the checked entries are allowed when clicking :guilabel:`Restrict internet access to selected websites`. Besides ``http://`` and ``https://`` also a leading ``*.`` is removed, while paths and port numbers are not, so always enter host names only.

The availability of the menu item depends on the backend configured on the teacher computer (i.e. in the configuration used by Veyon Master). The restriction itself is applied using the configuration of the student computers. Therefore the teacher and student computers should use the same backend and mode. When using the firewall backend, DNS servers outside the local subnets have to be added to the :guilabel:`Exceptions` (e.g. port ``53`` or the address of the DNS server).

Start behavior
--------------

In the general settings of the :guilabel:`Internet access control` configuration page the :guilabel:`Start behavior` defines the state applied when the Veyon Service starts (e.g. after a reboot):

Retain previous internet blocking state
    The block or restriction active before the restart is restored. This is the default.

Block internet access
    The Internet access is always blocked when the Veyon Service starts.

Restore internet access
    The Internet access is always restored when the Veyon Service starts.

Demo mode
---------

Without a valid license, the Internet access can be blocked or restricted in demo mode for a fixed time of 5 minutes. The remaining time is displayed and cannot be extended. Afterwards the Internet access is restored automatically.

The demo period starts with the first block or restriction. Activating the feature again does not extend it.

Command line interface
----------------------

The CLI module ``internet`` allows controlling the Internet access of the local computer at the command line, e.g. in scripts:

.. describe:: restrict [<DOMAIN> ...]

    This command restricts the Internet access to the specified domains. Without domains, the Internet access is blocked completely.

.. describe:: restore

    This command restores the Internet access.

.. note:: The commands require a valid license on the computer they are run on. Up to Veyon Add-ons 4.10 the commands were named ``block`` and ``unblock``.

To control the Internet access of remote computers, the features ``BlockInternetAccess`` and ``UnblockInternetAccess`` can be used with the ``feature`` module of the :ref:`CommandLineInterface`, e.g. ``veyon-cli feature start 192.168.1.2 BlockInternetAccess``.

Backends
--------

There are currently three backends providing different mechanisms to block the Internet access. All backends are described in the following subsections.

Block Internet access via system firewall
++++++++++++++++++++++++++++++++++++++++++

This is the standard backend that should preferably be used, as it offers the most flexibility and works most reliably. When this backend is used, the Veyon Service makes changes to the system firewall to block Internet access. There are platform-specific differences here:


Windows
    Veyon controls the integrated Windows Firewall and makes temporary changes to its configuration. This means that the **Windows Firewall must be activated**. In addition, changes to the **configuration of the Windows Firewall must not be prevented by group policies.**

Linux
    Veyon works on the basis of *nftables* and calls the related command line tool ``nft``. This is used to temporarily add additional rules to block Internet access.

    The rules are not persistent, i.e. they are lost after a reboot while the computer is still regarded as restricted. In this case restore the Internet access via Veyon Master before blocking it again.

For both operating systems, the backend configuration is identical. In general different modes are available. The mode selection depends on the network environment and the desired blocking behavior.

Block all outbound traffic for TCP and UDP ports
    This is the default mode and should work in most environments. In this mode the Veyon Service adds special rules to the firewall which block any traffic to the configured ports. Use this mode if blocking the TCP and UDP ports 80/443 and one or multiple custom ports (separated by space) is sufficient. To block all traffic use the second mode.

    On Windows the rules are named ``VeyonBlockRemoteTcpPorts`` and ``VeyonBlockRemoteUdpPorts``. Besides :guilabel:`80/443 (HTTP/HTTPS)` and :guilabel:`Custom` ports, also :guilabel:`21 (FTP)` can be blocked. Multiple ports, networks, hosts or server addresses can be separated by spaces, commas, semicolons or line breaks in all fields of this backend. Up to Veyon Add-ons 4.11.5 entries had to be separated either by spaces only or by commas only, i.e. lists like ``8080, 8443`` (comma followed by a space) did not work properly.

Block all outbound traffic to non-local subnets
    In this mode, all network traffic directed to networks outside the local subnets is blocked. On Windows, the Veyon service temporarily changes the configuration of all firewall profiles (domain, private, public) to "Outbound connections that do not match a rule are blocked". If :guilabel:`Exceptions` are configured, appropriate rules are added to allow access to these networks, hosts or ports. This can be used, for example, to preserve access to the intranet and other internally hosted platforms. External websites can also be defined as exceptions here under certain circumstances, but the addresses of all servers/CDNs from which the website loads resources must then also be specified.

    Starting with Veyon Add-ons 4.11.6 exception ports are allowed for UDP in addition to TCP on Windows as well, so e.g. port ``53`` also allows DNS queries.

Block traffic to (e.g. proxy or DNS) servers
    If the student computers access the Internet via a proxy server, you can select this option. A firewall rule is then added that simply blocks all traffic to the proxy address. Alternatively, access to certain DNS servers can also be blocked, although in most cases this leads to problems when accessing internal resources such as network drives etc.

Enable preconfigured firewall rule
    If the three modes above are not suitable for your network you can also configure an own custom rule in the Windows Firewall. This rule should be disabled by default. The Veyon Service will enable this rule while the Internet access is to be blocked. On Linux the Veyon Service calls ``nft`` to load the nftables rules from the file ``/etc/veyon/iac/firewall/rules.d/<RULENAME>``. You can define any nftables rules in this file.

Block Internet access by modifying routing table
++++++++++++++++++++++++++++++++++++++++++++++++

If the firewall backend cannot be used (e.g. if a 3rdparty firewall software is used instead of the Windows Firewall), you can use this backend as a fallback. It works in a very simple way by temporarily removing the default route from the routing table and/or adding a user-defined (possibly deliberately invalid) route to block Internet access. In any case, the settings should be made carefully so that access to the internal network continues to function properly. Especially in larger segmented networks, both options should be combined by removing the default route on the one hand and adding a route to the internal network on the other.

Remove default routes to block internet access
    The default routes are removed while the Internet access is blocked and added again afterwards. This option is enabled by default.

Add custom routes to block internet
    The routes listed in the table (:guilabel:`Name`, :guilabel:`Destination` and :guilabel:`Gateway`) are added while the Internet access is blocked. Multiple routes can be configured.

Block Internet access via proxy redirection
++++++++++++++++++++++++++++++++++++++++++++

On Windows, another possibility is to let Veyon temporarily change the local Internet connection settings such that they point to a non-existing (dummy) proxy server (:guilabel:`Redirected proxy address`, e.g. ``127.0.0.1:8000``). All browsers honoring the operating system's internet proxy settings are supported. It's possible to configure static :guilabel:`Exceptions` e.g. to Intranet and learning platforms. Unlike the two other backends, these exceptions also support wildcards (e.g. ``*.wikipedia.org``) to allow all subdomains or servers of a domain.

The default :guilabel:`Redirected proxy address` is ``0.0.0.0:8080``.

.. note:: This backend is only functional on Windows. On Linux, use the system firewall or routing table backend instead.
