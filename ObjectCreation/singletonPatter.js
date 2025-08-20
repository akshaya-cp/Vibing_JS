const Singleton = (function (){
    let instance; // This will be a private instance ( typical singleton pattern)

    function createInstance() {
        return {name: "akshaya" ,purpose : "to become a pro JS developer" };
    }

    return {
        getInstance : function(){
            if(!instance){      // Check if the instance is initialized or not
                instance = createInstance();    // Initialize it
            }
            return instance;            // Return the instance
        }
    };
    
})();

// A Singleton ensures only one object exists. No matter how many times you call it, you always get the same instance — commonly used in logging, config, or DB connections.

const obj1 = Singleton.getInstance();
const obj2 = Singleton.getInstance();

console.log(obj1 == obj2);   // This return true confirming that only one object is created (hence singleton behaviour confirmed)

// Can be used in loggin , DB connection etc