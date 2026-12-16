/****************** Object property initilizer shortland *******************/
    {
        function createMachine(name, status){
            return {
                name:name,
                status:status
            };
        }
        console.log(createMachine('Computer', 'On')); //{name: 'Computer', status: 'On'}
    
    }
   //or 
    {        
        function createMachine(name, status){
            return {name, status};
        }
         console.log(createMachine('Computer', 'On')); //{name: 'Computer', status: 'On'}
    }

    {
        // You can construct an object literal from local variables:
        let name = 'Computer',
        status = 'On';
        let machine = {
            name,
            status
        };
        console.log(machine); // {name: 'Computer', status: 'On'}
        
    }
    

/****************** End Object property initilizer shortland *******************/

/******************* Computed property name *****************/
    // Example 1
    {
        let name = 'machine name';
        let machine = {
            [name]: 'server',
            'machine hours' : 1000
        };
        console.log(machine[name]); // server
        console.log(machine['machine hours']); //1000
    }
    // Example 2
    {
        let prefix = 'machine';
        let machine = {
            [prefix + ' name'] : 'server',
            [prefix + ' hours'] : 1000
        };
        console.log(machine['machine name']); //server
        console.log(machine['machine hours']); //1000
    }

/******************* End Computed property name *****************/

/******************** Concise method syntax**********************/
    {
        let server={
            name: 'Server',
            restart: function(){
                console.log("The " + this.name + " is restarting...");
            }
        };
        server.restart(); // The Server is restarting...
    }
    // or using ES6
    {
        let server = {
            name: 'Server',
            restart(){
                console.log("The " + this.name + " is restarting...");
            }
        };
        server.restart();
    }

    // This shorthand sysntax is also known as the concise methos syntax. It's valid to have spaces in the property name.
    {
        let server = {
            name: "Server",
            restart(){
                console.log("The " + this.name + " is restarting...");
            },
            "starting up"(){
                console.log("The " + this.name + " is starting up...");
            }
        };
        server["starting up"]();
    }

/******************** End Concise method syntax**********************/