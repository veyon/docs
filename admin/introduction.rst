Introduction
============

About this manual
-----------------

This manual describes the installation and configuration of Veyon in a computer network and is addressed to system administrators and technically experienced users. For end users there is a separate user manual which describes the usage and individual functions of the user program (Veyon Master).

In the following sections of this chapter you will find basic information about Veyon and its components which are of fundamental importance for putting Veyon into operation.

Chapter :ref:`GettingStarted` guides you through a first complete setup, from the decisions before the installation to a classroom with verified connections. It links to the detailed chapters.

Chapter :ref:`Installation` covers the installation of Veyon on a Windows or Linux computer. It also contains information on how to perform or implement an automated installation.

Chapter :ref:`Configuration` explains how to configure and integrate Veyon using the graphical configuration tool, whereas the :ref:`ConfigurationReference` describes all available configuration settings and options in detail. Information and examples on how to connect Veyon to an LDAP or ActiveDirectory server can be found in chapter :ref:`LDAP`.

Chapter :ref:`Architecture` describes how the Veyon components work together on a computer and in the network and how they are protected. Chapter :ref:`Security` explains connection encryption, the verification of computers with pinned keys or a certificate authority, the storage of secrets and what is logged.

Veyon also has a command line interface (CLI) which can be used to modify the configuration, automate Veyon-related tasks and to use or control certain program features. All modules and commands of the command line tool are listed and explained in chapter :ref:`CommandLineInterface`.

In case Veyon causes problem during its installation or configuration actions can be taken as described in chapter :ref:`Troubleshooting`. Frequently asked questions are answered in chapter :ref:`FAQ`.

Before upgrading to a new release series of Veyon it's recommended to carefully read the :ref:`ReleaseNotes` for the respective version.


About Veyon
-----------

Veyon is a free and open source software for monitoring and controlling computers across multiple platforms. Veyon supports you in teaching in digital learning environments, performing virtual trainings or giving remote support. The following features are available in Veyon:

* Monitoring: overview of a (class) room with screen contents of computers being shown in thumbnails
* Remote view or control computers
* Broadcast the teacher's screen to all other computers in real time (full screen/window demo)
* Lock computers to control attention
* Distribute documents and other files to students and collect files from them
* Send text messages to students
* Power on, reboot or shutdown computers remotely
* Log out users
* Launch programs and open websites

.. index:: Teacher computer, Student computer, Master computer, Client computer

.. _Components:

Components
----------

.. index:: Software components

Veyon basically consists of a master and a service component which realize the interaction between teacher and student computers (also referred to as *master computer* and *client computer*):

.. image:: images/service-master-components.png
   :alt: Diagram: Veyon Master on the teacher computer connects to the Veyon Service on each of four student computers
   :scale: 50 %
   :align: center

In detail there are several software components that interact with each other in different ways. Chapter :ref:`Architecture` describes their processes, privileges and network connections in detail.

.. index:: Veyon Master

Veyon Master
    An application program that can be used to monitor and control other computers and utilize further Veyon features. In normal use, the program is started by the end user and accesses other computers via the Veyon Service.

.. index:: Veyon Service

Veyon Service
    A non-graphical service application which monitors user sessions on a computer and starts Veyon Server instances within these sessions. The service and its server subprocesses are required to run on all computers including teacher computers. The service also stores keys and passwords securely, provides directory access to the other components and requests the certificate of the computer.

.. index:: Veyon Server

Veyon Server
    A server application which provides access to a computer as well as control and application functions. In regular operation this program is started by the Veyon Service automatically and with elevated privileges so it can't be terminated by users. In Wayland sessions on Linux it runs as the logged on user, as screen capture requires this.

.. index:: Veyon Worker

Veyon Worker
    A helper program started by the server to provide specific functions in an isolated environment or in the context of the currently logged-on user. Those specific functions include the demo server on the teacher computer, the demo client on the student computers, the screen lock and text messages.

.. index:: Veyon Configurator, Configuration tool

Veyon Configurator
    A configuration tool which allows configuring and customizing all components of a local Veyon installation through a graphical user interface. The program is started by the administrator with elevated privileges whenever necessary.

.. index:: Veyon CLI

Veyon CLI
    A command line tool that in addition to the Veyon Configurator allows various configuration adjustments, automated tasks and the use of some Veyon features without graphical interaction. The program is run either interactively on the command line or script-controlled with usually administrative privileges.

.. index:: Veyon Authentication helper

Veyon Authentication helper
    A small helper program on Linux which verifies usernames and passwords via PAM when :ref:`logon authentication <ConfLogonAuthentication>` is used. Starting with Veyon 4.11.5 it runs as a D-Bus-activated system service (see :ref:`PlatformLinux`).

.. index:: Veyon Capture helper

Veyon Capture helper
    A helper program on Linux which captures the screen and injects input in Wayland sessions via the XDG desktop portal and PipeWire. It is started by Veyon Server and runs as the logged on user (see :ref:`PlatformWayland`).
