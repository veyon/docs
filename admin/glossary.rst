Technical glossary
==================

Connection security terms
-------------------------

The following terms are used in chapters :ref:`Architecture` and :ref:`Security`.

.. glossary::

    CA
      Certificate authority: issues certificates which confirm that a key belongs to a certain computer. Veyon brings its own CA, which runs in the Veyon Service of one computer (the *CA host*). See :ref:`SecurityPki`.

    CA host
      the computer whose Veyon Service acts as certificate authority. It holds the CA key and answers certificate requests of the other computers at port 11010. See :ref:`SecurityCaHost`.

    Certificate
      a file which contains the public part of a key together with the names of the computer it belongs to, signed by a CA (or by the key itself for a *self-signed certificate*).

    Directory broker
      the part of the Veyon Service which answers directory queries (computers, locations, user groups) of programs without administrator privileges, so that only the Veyon Service needs the directory credentials. See :ref:`ArchitectureDirectoryBroker`.

    Enrollment
      the automatic process in which a computer requests its certificate from the CA and later renews it. See :ref:`SecurityTrustBundle`.

    Enrollment window
      the period during which the CA accepts certificate requests of new computers. Renewals are possible at any time. See :ref:`SecurityPolicies`.

    Fingerprint
      a short checksum (SHA-256) of a public key, used to compare and pin keys.

    Host key
      the private key with which the Veyon Server of a computer proves its identity. It is created automatically and kept in the secret store.

    Pin
      a fingerprint of a computer's key stored in the configuration of Veyon Master. Veyon Master trusts exactly this key for this computer. See :ref:`SecurityPins`.

    Secret store
      the protected storage for passwords and keys, readable only by processes with administrator privileges. See :ref:`SecuritySecretStore`.

    Temporary key
      a key which the Veyon Server creates in memory when it has no usable host key. Connections are encrypted, but the identity of the computer can't be verified. See :ref:`SecurityConnectionStates`.

    TLS
      Transport Layer Security: the protocol Veyon uses to encrypt connections between computers and to verify their identity.

      .. seealso:: https://en.wikipedia.org/wiki/Transport_Layer_Security

    Trust anchor
      a CA certificate or a pin configured in Veyon Master. As soon as at least one trust anchor exists, Veyon Master only sends logon passwords to computers whose identity can be verified.

    Trust bundle
      a file created on the CA host which contains the CA certificate, the address of the CA host and an enrollment token. Importing it makes a computer trust the CA and request its certificate. See :ref:`SecurityTrustBundle`.

General terms
-------------

From Wikipedia, the free encyclopedia:

.. glossary::

    ACL
      Access Control List

    Client
      a piece of computer hardware or software that accesses a service made available by a server.

      .. seealso:: https://en.wikipedia.org/wiki/Client_(computing)

    FAQ
      a list of frequently asked questions (FAQs) and answers on a particular topic.

      .. seealso:: https://en.wikipedia.org/wiki/FAQ

    Host
      a computer or other device connected to a computer network. A network host may offer information resources, services, and applications to users or other nodes on the network. A network host is a network node that is assigned a network address.

      .. seealso:: https://en.wikipedia.org/wiki/Host_(network)

    Hostname
      a label that is assigned to a device connected to a computer network and that is used to identify the device in various forms of electronic communication, such as the World Wide Web.

      .. seealso:: https://en.wikipedia.org/wiki/Hostname

    IP
      the principal communications protocol in the Internet protocol suite for relaying datagrams across network boundaries. Its routing function enables internetworking, and essentially establishes the Internet.

      .. seealso:: https://en.wikipedia.org/wiki/Internet_Protocol

    IP Address
      a numerical label assigned to each device connected to a computer network that uses the Internet Protocol for communication.

      .. seealso:: https://en.wikipedia.org/wiki/IP_address

    IPv6
      the most recent version of the Internet Protocol (IP), the communications protocol that provides an identification and location system for computers on networks and routes traffic across the Internet.

      .. seealso:: https://en.wikipedia.org/wiki/IPv6

    Port
      an endpoint of communication. Physical as well as wireless connections are terminated at ports of hardware devices. At the software level, within an operating system, a port is a logical construct that identifies a specific process or a type of network service.

      .. seealso:: https://en.wikipedia.org/wiki/Port_(computer_networking)

    TCP
      one of the main protocols of the Internet protocol suite. It originated in the initial network implementation in which it complemented the Internet Protocol (IP). Therefore, the entire suite is commonly referred to as TCP/IP.

      .. seealso:: https://en.wikipedia.org/wiki/Transmission_Control_Protocol

    URL
      a reference to a web resource that specifies its location on a computer network and a mechanism for retrieving it.

      .. seealso:: https://en.wikipedia.org/wiki/URL

