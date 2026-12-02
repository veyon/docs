.. _Chat:

Chat
====

General
-------

The Veyon Chat add-on allows the teacher to start a common text chat with the users of the selected computers. All participants can write text messages which are shown to all other participants and the teacher. This can be used e.g. for answering questions during lessons without interrupting the whole class.


Initial setup
-------------

First of all the Veyon Add-ons package needs to be installed. Make sure to download and install the version corresponding to your Veyon installation, i.e. the version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.11.6 requires Veyon Add-ons 4.11.6). Please refer to :ref:`DeployingAddons` for further information.

.. important:: The add-on has to be installed on the teacher computers **and** on all student computers, since the chat window on the student computers is provided by the add-on as well.

After the installation has completed, you'll see some new configuration pages in the Veyon Configurator program. One of them is called :guilabel:`Chat` and allows to set up the add-on. In most cases you can leave the default settings and continue with deploying the add-on to the student computers.

.. important:: If you make changes to the configuration, remember to always deploy the updated configuration to the student computers! The nickname settings must be identical on the teacher and student computers.

Configuration
-------------

Nicknames
+++++++++

This section defines which names are displayed as senders of the chat messages.

Login names of users
    The login name of the logged on user is used as nickname. This is the default.

Full names of users
    The full name of the logged on user is used as nickname. If no full name is available, the login name is used instead.

Allow users to change their nicknames
    If this option is enabled, users can change their nickname in the chat window. To make sure all participants can still be identified, a custom nickname is always shown along with the login or full name of the user, e.g. ``Nickname (user)``.

    **Default:** *disabled*

The sender names of messages from student computers are determined by Veyon Master based on the information it has about the respective computer and its logged on user. Names submitted by the student computers are not used, except for custom nicknames if allowed. If no user is logged on, the computer name is shown.

Usage
-----

In Veyon Master select the computers whose users should take part in the chat and click the :guilabel:`Chat` button. If no computers are selected, the chat is started for all computers. The chat panel opens next to the computer monitoring view and a chat window opens on the selected student computers. Only the selected computers take part in the chat. To add further computers to a running chat, select them and click the :guilabel:`Chat` button again.

The chat panel in Veyon Master contains the following elements:

Chat title
    The title of the chat, which is shown in the title of the chat windows on the student computers. The default title is ``Veyon``. Click the button next to the field to change the title.

Nickname
    The name displayed as sender of the teacher's messages. If :guilabel:`Allow users to change their nicknames` is enabled, it can be changed using the button next to the field.

Messages
    All messages of the chat. The teacher's messages are highlighted. Enter a new message in the field below and press :kbd:`Enter` or click the button next to the field to send it.

Close chat
    Closes the chat on all computers. The chat history is cleared.

The chat window on the student computers runs in the session of the logged on user. It shows the messages of all participants and allows sending own messages. The window does not have a close button and is closed when the teacher closes the chat.

The following limits apply to all messages:

* A message can contain up to 1000 characters. Longer messages are truncated.
* A nickname can contain up to 64 characters.
* The chat window shows the last 1000 lines of the chat history.
* Each computer can send up to 5 messages within 5 seconds. Further messages are discarded.

.. note:: The content of chat messages is not written to log files.

Demo mode
---------

Without a valid license, the chat can be used in demo mode for a fixed time of 5 minutes. The remaining time is displayed when starting the chat and cannot be extended by starting the chat repeatedly. Afterwards the chat is closed automatically on all computers.

With a valid license, the chat can only be started if the number of computers displayed in Veyon Master does not exceed the number of computers covered by the license. See :ref:`Licensing` for details.

Troubleshooting
---------------

No chat window appears on a student computer
    Make sure the add-on is installed on the student computer in the exact version of Veyon and a user is logged on. Computers which were offline or not connected when the chat was started do not take part in the chat. Select them and click the :guilabel:`Chat` button again.

Messages of a computer are missing
    If a computer sends more than 5 messages within 5 seconds, further messages are discarded and Veyon Master logs the warning ``discarding chat messages from computer … due to rate limit``.

Nicknames are displayed differently than expected
    Check that the settings in the :guilabel:`Nicknames` section are identical on the teacher and student computers.

Limitations
-----------

* Only plain text messages are supported.
* The chat history is not saved and is cleared when the chat is closed or Veyon Master is closed.
* Only one chat can be run per Veyon Master instance at a time.
