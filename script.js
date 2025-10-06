const checkEven = new Promise((resolve, reject) => {
  let number = 4;

  if (number % 2 === 0) {
    resolve("The number is even!");
  } else {
    reject("The number is odd!");
  }
});

// checkEven
//   .then((message) => console.log(message)) // On success
//   .catch((error) => console.error(error)) // On failure
//   .finally(() => console.log("Promise has been handled.")); // Always runs

// async/await version
async function checkNumber() {
  try {
    const message = await checkEven;
    console.log(message);
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Async function has been handled.");
  }
}

checkNumber();

const fetchData = async () => {
  try {
    const response = await fetch("https://dummyjson.com/test", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Status codes - 200-299 are successful responses
    // 300-399 are redirection messages
    // 400-499 are client error responses
    // 500-599 are server error responses
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

fetchData();

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded and parsed");
});
