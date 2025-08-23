// IndexedDB is like a local hard drive inside your browser where you can store structured data, images, or even entire apps offline 


let request = indexedDB.open("Database",1); // Open or create database --> "Database" with version 1

//Runs to create the database
request.onupgradeneeded = (event) => {
    let db = event.target.result    //Fetch the db instance

    let store = db.createObjectStore("Users" , {keypath: "id"});  // creating store object named user ( its a table in terms of sql) keypath means each user have unique id
    store.createIndex("nameIndex", "name" ,{unique : false});

    console.log("DataBase setup completed");
}

// 1. Open (or create) a database
let request = indexedDB.open("MyDatabase", 1);

request.onupgradeneeded = (event) => {
  let db = event.target.result;

  // Create an object store (like a table) with "id" as the key
  let store = db.createObjectStore("users", { keyPath: "id" });

  // Create an index on "name" property
  store.createIndex("nameIndex", "name", { unique: false });
};

request.onsuccess = (event) => {
  let db = event.target.result;

  // 2. Start a transaction to add data
  let tx = db.transaction("users", "readwrite");
  let store = tx.objectStore("users");

  // Add a record
  store.add({ id: 1, name: "Akshaya", age: 22 });

  // 3. Query by index
  let index = store.index("nameIndex");
  let query = index.get("Akshaya");
  query.onsuccess = () => console.log(query.result);
};