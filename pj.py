#include <stdio.h>
#include <string.h>

int main() {
    char name[50];
    char firstLetter;
    int height;

    printf("Welcome to the Mario Stairs Game!\n");
    printf("What's your name, player? ");
    scanf("%49s", name);

    firstLetter = name[0];
    printf("Hello, %s! I'm going to call you %c.\n", name, firstLetter);

    // Loop until a valid height is entered
    do {
        printf("How tall should your stairs be (1-8)? ");
        scanf("%d", &height);
        if (height < 1 || height > 8) {
            printf("Oops! You need to choose a number between 1 and 8.\n");
        }
    } while (height < 1 || height > 8);

    printf("\nGet ready, %s! Here's your stairs:\n\n", name);

    // Build the stairs
    for (int row = 1; row <= height; row++) {
        // Print spaces first
        for (int space = 0; space < height - row; space++) {
            printf(" ");
        }
        // Print hashes
        for (int hash = 0; hash < row; hash++) {
            printf("#");
        }
        printf("\n");
    }

    printf("\nCongratulations, %s! You've climbed your stairs!\n", name);
    printf("Thanks for playing the Mario Stairs Game. Bye!\n");

    return 0;
}
Welcome to the Mario Stairs Game!
Whats your name, player? Alex
Hello, Alex! Im going to call you A.
How tall should your stairs be (1-8)? 5

Get ready, Alex! Heres your stairs:

    #
   ##
  ###
 ####
#####

Congratulations, Alex! You ve climbed your stairs!
Thanks for playing the Mario Stairs Game. Bye!
