#include <stdio.h>

int main() {
    int grade;      // Numeric grade input
    char letter;    // Letter grade
    char choice;    // User choice to continue

    printf("=== Welcome to the Grade Calculator! ===\n\n");

    // Loop to allow multiple grade entries
    do {
        // Prompt for numeric grade
        printf("Enter a numeric grade (0-100): ");
        if (scanf("%d", &grade) != 1) {
            printf("Invalid input. Please enter a number between 0 and 100.\n\n");
            while (getchar() != '\n');  // Clear buffer
            choice = 'y'; // Continue loop
            continue;
        }

        // Validate grade range
        if (grade < 0 || grade > 100) {
            printf("Invalid grade. Please enter a number between 0 and 100.\n\n");
            choice = 'y'; // Continue loop
            continue;
        }

        // Convert numeric grade to letter using if-else
        if (grade >= 90) {
            letter = 'A';
        } else if (grade >= 80) {
            letter = 'B';
        } else if (grade >= 70) {
            letter = 'C';
        } else if (grade >= 60) {
            letter = 'D';
        } else {
            letter = 'F';
        }

        // Display grade
        printf("Grade: %d = %c\n", grade, letter);

        // Feedback using switch statement
        switch (letter) {
            case 'A':
                printf("Excellent! Outstanding performance!\n");
                break;
            case 'B':
                printf("Great work! You're doing well in this course.\n");
                break;
            case 'C':
                printf("Good job! Keep working to improve.\n");
                break;
            case 'D':
                printf("You passed, but there is room for improvement.\n");
                break;
            case 'F':
                printf("Don't be discouraged. Keep practicing and ask for help!\n");
                break;
        }

        // Ask user if they want to enter another grade
        printf("\nDo you want to enter another grade? (y/n): ");
        scanf(" %c", &choice);  // Space before %c skips newline
        printf("\n");

    } while (choice == 'y' || choice == 'Y');

    // Exit message
    printf("Thank you for using the Grade Calculator!\n");

    return 0;
}
