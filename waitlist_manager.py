#!/usr/bin/env python3
"""
waitlist_manager.py

A small command-line waitlist manager using a custom singly linked list.

Implements:
- Node class
- LinkedList class with add_front, add_end, remove, print_list
- Interactive waitlist_generator() function

Run this file and follow the menu to add/remove/print customers.
"""

from typing import Optional


class Node:
    """A node in a singly linked list storing a single customer's name."""

    def __init__(self, name: str):
        self.name: str = name
        self.next: Optional[Node] = None


class LinkedList:
    """Singly linked list used to manage the waitlist."""

    def __init__(self):
        self.head: Optional[Node] = None

    def add_front(self, name: str) -> str:
        """Add a new Node with `name` to the front (head) of the list."""
        new_node = Node(name)
        new_node.next = self.head
        self.head = new_node
        return f"Added {name} to the front of the waitlist"

    def add_end(self, name: str) -> str:
        """Add a new Node with `name` to the end of the list."""
        new_node = Node(name)
        if self.head is None:
            self.head = new_node
            return f"{name} added to the end of the waitlist"

        current = self.head
        while current.next is not None:
            current = current.next
        current.next = new_node
        return f"{name} added to the end of the waitlist"

    def remove(self, name: str) -> str:
        """Remove the first node whose name matches `name`.

        Returns a message indicating success or that the name was not found.
        """
        current = self.head
        prev = None

        while current is not None:
            if current.name == name:
                # Found the node to remove
                if prev is None:
                    # removing head
                    self.head = current.next
                else:
                    prev.next = current.next
                return f"Removed {name} from the waitlist"
            prev = current
            current = current.next

        return f"{name} not found"

    def print_list(self) -> None:
        """Print the current waitlist in order from head to tail."""
        if self.head is None:
            print("The waitlist is empty")
            return

        print("Current waitlist:")
        current = self.head
        while current is not None:
            print(f"- {current.name}")
            current = current.next


def waitlist_generator() -> None:
    """Interactive command-line interface for the waitlist manager."""
    waitlist = LinkedList()

    menu = (
        "--- Waitlist Manager ---\n"
        "1. Add customer to front\n"
        "2. Add customer to end\n"
        "3. Remove customer by name\n"
        "4. Print waitlist\n"
        "5. Exit\n"
    )

    while True:
        print(menu)
        choice = input("Choose an option (1–5): ").strip()

        if choice == "1":
            name = input("Enter customer name to add to front: ").strip()
            if name:
                print(waitlist.add_front(name))
            else:
                print("No name entered. Nothing added.")

        elif choice == "2":
            name = input("Enter customer name to add to end: ").strip()
            if name:
                print(waitlist.add_end(name))
            else:
                print("No name entered. Nothing added.")

        elif choice == "3":
            name = input("Enter customer name to remove: ").strip()
            if name:
                print(waitlist.remove(name))
            else:
                print("No name entered. Nothing removed.")

        elif choice == "4":
            waitlist.print_list()

        elif choice == "5":
            print("Exiting waitlist manager.")
            break

        else:
            print("Invalid selection. Please choose a number between 1 and 5.")


# Design memo (200-300 words)
# ---------------------------
# How the list works:
# The waitlist is implemented as a singly linked list where each Node holds a
# customer's name and a reference to the next Node. The LinkedList class keeps
# track of the head node (the first person on the list). add_front() creates a
# new node and points it to the former head so the new node becomes the new
# head. add_end() walks the list from head to tail and appends a new node. The
# remove() method searches for the first node with a matching name, re-links the
# neighbors (or updates the head) and so removes the node from the chain.
# print_list() traverses from head to tail and prints each name in order.
#
# Role of head:
# The head acts as the entry point to the entire list — without the head the
# list is inaccessible. Modifying the head lets us insert at the front quickly
# (O(1) time). Because this is a singly linked list we can only traverse forward
# from the head; removing or appending near the tail requires walking from the
# head until the target position (O(n) time).
#
# When a custom list is useful:
# Real engineers build custom linked lists when they need control over memory
# layout, want predictable insertion/removal behavior, or must implement a low
# dependency internal API for domain-specific behavior (e.g., priority insertion
# like VIPs to front). Linked lists are also used in systems with streaming
# inserts/removals, when constant-time head/tail operations are required and the
# ordering of nodes needs to be represented explicitly. Finally, implementing
# these structures is a good learning exercise that helps engineers reason about
# pointers, complexity, and edge cases encountered in production code.


if __name__ == "__main__":
    waitlist_generator()
