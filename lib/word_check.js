export async function isWordCorrect(word) {
  // Convert the word to lowercase using toLowerCase()
  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`;

  try {
    const res = await fetch(url);

    // Check if the response is OK (status code 200)
    if (!res.ok) {
      console.log("Word not found");
      return false;
    } else {
      console.log("Correct word");
      return true;
    }
  } catch (error) {
    console.error("Error:", error);
    return false;  // Handle any network error or other exceptions
  }
}
