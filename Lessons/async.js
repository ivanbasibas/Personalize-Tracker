// const fakeFetchExpenses = function () {
//   return new Promise((resolve, reject) => {
//     const timer = Math.random();
//     setTimeout(() => {
//       if (timer < 1) {
//         resolve([
//           { amount: 500, category: "Food" },
//           { amount: 300, category: "Transportation" },
//           { amount: 1000, category: "Bills" },
//         ]);
//       } else {
//         reject("Failed to load expenses");
//       }
//     }, 2000);
//   });
// };

// // fakeFetchExpenses()
// //   .then((expenses) => {
// //     console.log(expenses);
// //   })
// //   .catch((error) => {
// //     console.log(error);
// //   });

// // fakeFetchExpenses()
// //   .then((expenses) => {
// //     return expenses.reduce((acc, el) => acc + el.amount, 0);
// //   })
// //   .then((total) => {
// //     return Intl.NumberFormat("en-PH", {
// //       style: "currency",
// //       currency: "PHP",
// //     }).format(total);
// //   })
// //   .then((result) => {
// //     console.log(result);
// //   })
// //   .catch((error) => {
// //     console.log(error);
// //   });

// const loadExpense = async function () {
//   try {
//     const expenses = await fakeFetchExpenses();
//     const total = expenses.reduce((acc, el) => acc + el.amount, 0);
//     if (total > 1000) {
//       throw new Error("more than 1000");
//     }
//     const formattedTotal = Intl.NumberFormat("en-PH", {
//       style: "currency",
//       currency: "PHP",
//     }).format(total);
//     console.log(formattedTotal);
//   } catch (err) {
//     console.log(`Error : ${err}`);
//   } finally {
//     console.log("Finished");
//   }
// };

// loadExpense();

// // const fetchData = async function () {
// //   try {
// //     const usersPromise = fetch("https://jsonplaceholder.typicode.com/users");
// //     const res = await usersPromise;
// //     if (!res.ok) throw new Error("404");
// //     const resJson = res.json();
// //     const usersData = await resJson;

// //     const usersNames = usersData.map((el) => el.name);
// //     const usersOverFive = usersData.filter((el) => el.id > 5);
// //     const sumUsersID = usersData.reduce((acc, el) => acc + el.id, 0);
// //     const userSeven = usersData.find((el) => el.id === 7);
// //     console.log(userSeven);
// //   } catch (err) {
// //     console.log(`ERROR: ${err}`);
// //   }
// // };

// // fetchData();

// const fetchData = async function () {
//   const usersPromise = fetch("https://jsonplaceholder.typicode.com/users");
//   const postsPromise = fetch("https://jsonplaceholder.typicode.com/posts");

//   const res = await Promise.all([usersPromise, postsPromise]);
//   const resJson = res.map((el) => el.json());
//   const [users, posts] = await Promise.all(resJson);

//   console.log(users, posts);
// };

// fetchData();

// const fakeFetchExpenses2 = function (status, delay) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (status === "resolved") {
//         resolve([
//           { amount: 500, category: "Food" },
//           { amount: 300, category: "Transportation" },
//           { amount: 1000, category: "Bills" },
//         ]);
//       }
//       if (status === "rejected") {
//         reject("ERROR FETCHING DATA");
//       }
//     }, delay * 1000);
//   });
// };

// const fetchData2 = async function () {
//   try {
//     const winner = await Promise.any([
//       fakeFetchExpenses2("rejected", 3),
//       fakeFetchExpenses2("rejected", 1),
//       fakeFetchExpenses2("resolved", 2),
//     ]);

//     console.log(winner);
//   } catch (err) {
//     console.log(`Error: ${err}`);
//   }
// };

// fetchData2();

// const fetchData3 = async function () {
//   try {
//     const winner = await Promise.race([
//       fakeFetchExpenses2("rejected", 3),
//       fakeFetchExpenses2("rejected", 1),
//       fakeFetchExpenses2("resolved", 2),
//     ]);

//     console.log(winner);
//   } catch (err) {
//     console.log(`Error: ${err}`);
//   }
// };

// fetchData3();

// const fetchData4 = async function () {
//   try {
//     const results = await Promise.allSettled([
//       fakeFetchExpenses2("resolved", 3),
//       fakeFetchExpenses2("rejected", 1),
//       fakeFetchExpenses2("resolved", 2),
//     ]);

//     console.log(results);
//   } catch (err) {
//     console.log(`Error: ${err}`);
//   }
// };

// fetchData4();

// const loadUsers = async function () {
//   try {
//     console.log("Loading User...");
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     if (!res.ok) throw new Error("HTTP Error");
//     const userData = res.json();
//     const users = await userData;
//     console.log(users);
//   } catch {
//     console.log(`Failed to load users`);
//   } finally {
//     console.log("Request Finished");
//   }
// };

// loadUsers();

const loadDashboard = async function () {
  try {
    const usersP = fetch("https://jsonplaceholder.typicode.com/users");
    const postsP = fetch("https://jsonplaceholder.typicode.com/posts");
    const todosP = fetch("https://jsonplaceholder.typicode.com/todos");

    const res = await Promise.all([usersP, postsP, todosP]);
    console.log(res);

    res.forEach((el) => {
      if (!el.ok) {
        throw new Error("HTTP ERROR");
      }
    });

    const dataP = res.map((el) => el.json());
    console.log(dataP);

    const [users, posts, todos] = await Promise.all(dataP);

    const usersNames = users.map((el) => el.name);
    const user1posts = posts.filter((el) => el.userId === 1);
    const completedTodosLenght = todos.filter((el) => el.completed).length;

    console.log(`Users: ${usersNames}`);
    console.log(`Posts by User 1: ${user1posts}`);
    console.log(`Completed Todos: ${completedTodosLenght}`);
  } catch (err) {
    console.log(`ERROR: ${err}`);
  } finally {
    console.log("Dashboard loading finished");
  }
};

loadDashboard();
