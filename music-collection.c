#include <stdio.h>
#include <string.h>

// Define the song structure
struct song {
    char title[100];
    char artist[100];
    int plays;
};

// Function prototypes
void displayAllSongs(struct song collection[], int size);
void playSong(struct song collection[], int size);
void findMostPlayed(struct song collection[], int size);
void searchByArtist(struct song collection[], int size);
void showStatistics(struct song collection[], int size);
void displayMenu();

int main() {
    // Initialize the music collection with sample data
    struct song collection[5] = {
        {"Bohemian Rhapsody", "Queen", 15},
        {"Hotel California", "Eagles", 8},
        {"Imagine", "John Lennon", 12},
        {"Stairway to Heaven", "Led Zeppelin", 20},
        {"Sweet Child O' Mine", "Guns N' Roses", 3}
    };
    
    int size = 5;
    int choice;
    
    printf("=== PERSONAL MUSIC COLLECTION ===\n\n");
    
    // Main program loop
    while (1) {
        displayMenu();
        printf("Choose option: ");
        scanf("%d", &choice);
        getchar(); // Consume newline character
        printf("\n");
        
        switch (choice) {
            case 1:
                displayAllSongs(collection, size);
                break;
            case 2:
                playSong(collection, size);
                break;
            case 3:
                findMostPlayed(collection, size);
                break;
            case 4:
                searchByArtist(collection, size);
                break;
            case 5:
                showStatistics(collection, size);
                break;
            case 6:
                printf("Thanks for using your music collection!\n");
                return 0;
            default:
                printf("Invalid option. Please try again.\n\n");
        }
    }
    
    return 0;
}

// Display the menu
void displayMenu() {
    printf("Menu:\n");
    printf("1. View all songs\n");
    printf("2. Play a song\n");
    printf("3. Find most played song\n");
    printf("4. Search by artist\n");
    printf("5. Show statistics\n");
    printf("6. Exit\n");
}

// Display all songs in the collection
void displayAllSongs(struct song collection[], int size) {
    printf("Your Music Collection:\n");
    for (int i = 0; i < size; i++) {
        printf("%d. %s by %s (%d plays)\n", 
               i + 1, 
               collection[i].title, 
               collection[i].artist, 
               collection[i].plays);
    }
    printf("\n");
}

// Play a song (find by title and increment play count)
void playSong(struct song collection[], int size) {
    char searchTitle[100];
    int found = 0;
    
    printf("Enter song title to play: ");
    fgets(searchTitle, sizeof(searchTitle), stdin);
    
    // Remove newline character from fgets
    searchTitle[strcspn(searchTitle, "\n")] = '\0';
    
    // Search for the song
    for (int i = 0; i < size; i++) {
        if (strcmp(collection[i].title, searchTitle) == 0) {
            collection[i].plays++;
            printf("Now playing: %s by %s\n", 
                   collection[i].title, 
                   collection[i].artist);
            printf("Play count updated to: %d\n\n", collection[i].plays);
            found = 1;
            break;
        }
    }
    
    if (!found) {
        printf("Song not found in your collection.\n\n");
    }
}

// Find and display the most played song
void findMostPlayed(struct song collection[], int size) {
    int maxIndex = 0;
    
    // Find the song with the highest play count
    for (int i = 1; i < size; i++) {
        if (collection[i].plays > collection[maxIndex].plays) {
            maxIndex = i;
        }
    }
    
    printf("Most played song: %s by %s (%d plays)\n\n", 
           collection[maxIndex].title, 
           collection[maxIndex].artist, 
           collection[maxIndex].plays);
}

// Search for all songs by a specific artist
void searchByArtist(struct song collection[], int size) {
    char searchArtist[100];
    int found = 0;
    
    printf("Enter artist name: ");
    fgets(searchArtist, sizeof(searchArtist), stdin);
    
    // Remove newline character from fgets
    searchArtist[strcspn(searchArtist, "\n")] = '\0';
    
    printf("Songs by %s:\n", searchArtist);
    
    // Search for all songs by the artist
    for (int i = 0; i < size; i++) {
        if (strcmp(collection[i].artist, searchArtist) == 0) {
            printf("- %s (%d plays)\n", 
                   collection[i].title, 
                   collection[i].plays);
            found = 1;
        }
    }
    
    if (!found) {
        printf("No songs found by this artist.\n");
    }
    
    printf("\n");
}

// Show collection statistics
void showStatistics(struct song collection[], int size) {
    int totalPlays = 0;
    
    // Calculate total plays
    for (int i = 0; i < size; i++) {
        totalPlays += collection[i].plays;
    }
    
    // Calculate average
    float averagePlays = (float)totalPlays / size;
    
    printf("Collection Statistics:\n");
    printf("Total songs: %d\n", size);
    printf("Total plays: %d\n", totalPlays);
    printf("Average plays per song: %.1f\n\n", averagePlays);
}
