const questionsByClass = {
    "3": [
        /* MCQ (1‑15) */
        {
         question: "What does LED stand for?",
         options: ["Light Emitting Device", "Light Energy Diode", "Light Emitting Diode", "Low Emission Display"],
         answer: "c"
       },
       {
         question: "What component provides power in the LED circuit?",
         options: ["Resistor", "Wire", "Battery", "Switch"],
         answer: "c"
       },
       {
         question: "What happens if the LED is connected in reverse polarity?",
         options: ["It will glow brighter", "It will not glow", "It will blink", "It will change color"],
         answer: "b"
       },
       {
         question: "What is the role of a resistor in an LED circuit?",
         options: ["Increase current", "Store power", "Limit current", "Blink the LED"],
         answer: "c"
       },
       {
         question: "What does a switch do in a circuit?",
         options: ["Changes LED color", "Stores energy", "Opens or closes the circuit", "Increases voltage"],
         answer: "c"
       },
       {
         question: "What is the longer leg of an LED called?",
         options: ["Cathode", "Anode", "Switch", "Resistor"],
         answer: "b"
       },
       {
         question: "What happens when the circuit is closed?",
         options: ["The LED glows", "The LED turns off", "Nothing happens", "The switch opens"],
         answer: "a"
       },
       {
         question: "What happens when a circuit is open?",
         options: ["LED glows", "Current flows", "Circuit breaks", "Battery works faster"],
         answer: "c"
       },
       {
         question: "What is the typical voltage required to glow a red LED?",
         options: ["5V", "3V", "9V", "1V"],
         answer: "b"
       },
       {
         question: "What are wires used for in a circuit?",
         options: ["To create sound", "To carry electricity", "To store current", "To turn off the LED"],
         answer: "b"
       },
       {
         question: "What material are wires made of?",
         options: ["Plastic", "Metal", "Wood", "Paper"],
         answer: "b"
       },
       {
         question: "Which component limits current flow in a circuit?",
         options: ["Wire", "LED", "Battery", "Resistor"],
         answer: "d"
       },
       {
         question: "What is the main reason the LED glows in a circuit?",
         options: ["Because we use a switch", "Because we use wires", "Because electricity flows through it", "Because it’s red or green"],
         answer: "c"
       },
       {
         question: "What happens if there is no resistor in the circuit?",
         options: ["LED blinks", "LED burns out", "LED changes color", "Circuit stops"],
         answer: "b"
       },
       {
         question: "What connects all the components together in a circuit?",
         options: ["Rubber bands", "Plastic pipes", "Wires", "Magnets"],
         answer: "c"
       },
   
       /* MSQ (16‑25) */
         {
           question: "Which components are essential for a basic LED circuit?",
           options: ["Battery", "Switch", "Resistor", "Plate"],
           answer: ["a","b","c"]  // ← fill correct letter (a/b/c/d)
         },
         {
           question: "Why might an LED not glow in a circuit?",
           options: [
             "LED is not placed in correct direction",
             "Open switch/Switch off",
             "Weak battery",
             "LED color"
           ],
           answer: ["a","b","c"]
         },
         {
           question: "What can control the brightness of an LED?",
           options: ["Resistor value", "Battery voltage", "Type of switch", "LED size"],
           answer: ["a","b"]
         },
         {
           question: "What happens when we press a push-button switch in the circuit?",
           options: [
             "Circuit gets completed",
             "Electricity flows",
             "Resistor changes value",
             "LED turns off"
           ],
           answer: ["a","b"]
         },
         {
           question: "What should be checked if the LED doesn't light up?",
           options: [
             "LED polarity",
             "Battery terminals",
             "Wire connections",
             "LED color"
           ],
           answer: ["a","b","c"]
         },
         {
           question: "Which of these are energy sources?",
           options: ["Battery", "Solar cell", "Switch", "LED"],
           answer: ["a","b"]
         },
         {
           question: "What are the signs of a broken circuit?",
           options: [
             "LED does not glow",
             "Resistor gets hot",
             "Switch is open",
             "LED gets brighter"
           ],
           answer: ["a","c"]
         },
         {
           question: "Which statements are true about resistors?",
           options: [
             "Limit current",
             "Help LED glow safely",
             "Store charge",
             "Change LED color"
           ],
           answer: ["a","b"]
         },
         {
           question: "What are safe ways to connect an LED?",
           options: [
             "Long leg to +",
             "Short leg to -",
             "Direct to 9V battery",
             "With a resistor"
           ],
           answer: ["a","b","d"]
         },
         {
           question: "Which of these affect how an LED glows?",
           options: [
             "Current through it",
             "Direction of current",
             "Resistor value",
             "Color of wires used"
           ],
           answer: ["a","b","c"]
         },
   
         { question: "Assertion (A): A switch controls the LED turning on and off.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Reason (R): A switch completes or breaks the circuit.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question: "Assertion (A): LED won’t glow if connected in reverse.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Reason (R): LED works only when current flows in the correct direction.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question: "Assertion (A): The LED turns off when the switch is open.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Reason (R): An open switch breaks the circuit.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question: "Assertion (A): Using no resistor in a 9V circuit will burn out the LED.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Reason (R): LEDs do not need current control.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "Both A and R are false."
       ],
       answer: "c"
     },
     {
       question: "Assertion (A): The longer leg of an LED is the negative terminal.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Reason (R): The longer leg of the LED connects to the positive terminal.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "Both A and R are false."
       ],
       answer: "d"
     }
       
     ],
     "4":[ /* MCQ (1‑15) */
       {
         question: "What is the full form of LED?",
         options: [
           "Light Emitting Device",
           "Light Emitting Diode",
           "Low Energy Diode",
           "Light Electric Display"
         ],
         answer: "b"
       },
       {
         question: "What is the role of a resistor in a circuit?",
         options: [
           "To increase brightness",
           "To store electricity",
           "To limit the current flow",
           "To make sound"
         ],
         answer: "c"
       },
       {
         question: "What does a capacitor do?",
         options: [
           "Produces light",
           "Charges the resistor",
           "Stores and releases electricity",
           "Decreases LED size"
         ],
         answer: "c"
       },
       {
         question: "What happens if the LED is connected in reverse?",
         options: [
           "It glows brighter",
           "It blinks",
           "It won’t glow",
           "It makes noise"
         ],
         answer: "c"
       },
       {
         question: "What does the switch do in a circuit?",
         options: [
           "Changes battery power",
           "Connects the wires",
           "Turns the circuit on/off",
           "Stores energy"
         ],
         answer: "c"
       },
       {
         question: "What is the job of a battery in an LED circuit?",
         options: [
           "To make sound",
           "To give power",
           "To reduce brightness",
           "To store charge"
         ],
         answer: "b"
       },
       {
         question: "What is the unit of resistance?",
         options: ["Volt", "Ohm (Ω)", "Ampere", "Farad"],
         answer: "b"
       },
       {
         question: "What happens when the switch is off?",
         options: [
           "The LED glows",
           "The circuit is complete",
           "The circuit is broken",
           "The LED blinks"
         ],
         answer: "c"
       },
       {
         question: "What kind of energy does an LED produce?",
         options: [
           "Sound energy",
           "Light energy",
           "Mechanical energy",
           "Thermal energy"
         ],
         answer: "b"
       },
       {
         question: "Which component stores electricity for a short time?",
         options: ["LED", "Resistor", "Capacitor", "Wire"],
         answer: "c"
       },
       {
         question: "If a 1000Ω resistor is replaced with a 10Ω resistor, what happens?",
         options: [
           "LED glows dimmer",
           "LED glows brighter",
           "LED stops glowing",
           "LED blinks"
         ],
         answer: "b"
       },
       {
         question: "Which component allows electricity to flow easily?",
         options: ["Rubber", "Plastic", "Copper wire", "Magnet"],
         answer: "c"
       },
       {
         question: "What happens when a capacitor is added to the LED circuit?",
         options: [
           "LED turns off instantly",
           "LED stays on longer after switch is released",
           "LED blinks fast",
           "Resistor gets damaged"
         ],
         answer: "b"
       },
       {
         question: "What happens when the battery dies?",
         options: [
           "LED glows brighter",
           "LED turns off",
           "Resistor breaks",
           "Capacitor charges more"
         ],
         answer: "b"
       },
       {
         question: "What is the effect of a large resistor in the circuit?",
         options: [
           "More current flows",
           "LED glows brighter",
           "LED glows dimmer",
           "LED blinks continuously"
         ],
         answer: "c"
       },
   
       //MSQ
       {
         question: "What are the necessary components for a basic LED circuit?",
         options: ["Battery", "Resistor", "Capacitor", "Magnet"],
         answer: ["a","b"]             // Battery is essential (plus LED, of course)
       },
       {
         question: "What might cause an LED not to glow?",
         options: [
           "Battery is dead",
           "LED is in reverse",
           "Capacitor is missing",
           "Switch is off"
         ],
         answer: "b"
       },
       {
         question: "How can you make the LED glow dimmer?",
         options: [
           "Use a bigger resistor",
           "Use a weaker battery",
           "Add a capacitor",
           "Add another LED in series"
         ],
         answer: "a"
       },
       {
         question: "What does a capacitor do in a circuit?",
         options: [
           "Stores and releases electricity",
           "Delays turning off of LED",
           "Lights up by itself",
           "Makes sound"
         ],
         answer: "a"
       },
       {
         question: "What happens when you press a push button?",
         options: [
           "Circuit completes",
           "Capacitor charges",
           "LED glows",
           "Resistor stores energy"
         ],
         answer: "a"
       },
       {
         question: "What happens if no resistor is used?",
         options: [
           "LED glows brighter",
           "LED may burn out",
           "Too much current flows",
           "Capacitor stops working"
         ],
         answer: "b"
       },
       {
         question: "What happens when the capacitor size increases?",
         options: [
           "LED blinks faster",
           "LED stays on longer",
           "LED gets brighter",
           "LED turns off quicker"
         ],
         answer: "b"
       },
       {
         question: "How can you extend the LED glow time after switch is released?",
         options: [
           "Use a larger capacitor",
           "Use a 9V battery",
           "Use a push button",
           "Use a smaller resistor"
         ],
         answer: "a"
       },
       {
         question: "Why is the resistor connected in series with the LED?",
         options: [
           "To protect LED",
           "To store electricity",
           "To limit current",
           "To increase resistance"
         ],
         answer: "c"
       },
       {
         question: "What can cause an LED to glow dimmer in a series connection?",
         options: [
           "Each LED shares current",
           "More LEDs added",
           "Voltage divided",
           "Capacitor not charged"
         ],
         answer: "a"
       },
       //A&R
       {
         question: "Assertion (A): A resistor protects the LED.<br>Reason (R): It controls the current in the circuit.",
         options: [
           "Both A and R are true, and R explains A.",
           "Both A and R are true, but R does not explain A.",
           "A is true, R is false.",
           "A is false, R is true."
         ],
         answer: "a"
       },
       {
         question: "Assertion (A): A capacitor makes the LED stay on for a few seconds after turning off.<br>Reason (R): It slowly releases stored energy.",
         options: [
           "Both A and R are true, and R explains A.",
           "Both A and R are true, but R does not explain A.",
           "A is true, R is false.",
           "A is false, R is true."
         ],
         answer: "a"
       },
       {
         question: "Assertion (A): If the LED is connected in reverse, it still glows.<br>Reason (R): Electricity flows only in one direction through an LED.",
         options: [
           "Both A and R are true, and R explains A.",
           "Both A and R are true, but R does not explain A.",
           "A is true, R is false.",
           "A is false, R is true."
         ],
         answer: "d"
       },
       {
         question: "Assertion (A): A bigger resistor makes the LED glow brighter.<br>Reason (R): More resistance limits current, making LED dimmer.",
         options: [
           "Both A and R are true, and R explains A.",
           "Both A and R are true, but R does not explain A.",
           "A is true, R is false.",
           "A is false, R is true."
         ],
         answer: "d"
       },
       {
         question: "Assertion (A): Removing the battery turns off the LED immediately.<br>Reason (R): The LED might stay on briefly because capacitor can store charge.",
         options: [
           "Both A and R are true, and R explains A.",
           "Both A and R are true, but R does not explain A.",
           "A is true, R is false.",
           "A is false, R is true."
         ],
         answer: "d"
       }],
       "5":[
           //class 5 mcq
     {
       question: "What does the OUT pin of an IR sensor do?",
       options: [
         "Charges the battery",
         "Controls the resistor",
         "Sends a signal when an object is detected",
         "Lights up the IR sensor"
       ],
       answer: "c"
     },
     {
       question: "What component makes sound when power is given?",
       options: ["LED", "Buzzer", "Resistor", "Capacitor"],
       answer: "b"
     },
     {
       question: "What is the role of the resistor in the circuit?",
       options: [
         "Turns on the sensor",
         "Protects the LED by limiting current",
         "Produces sound",
         "Increases voltage"
       ],
       answer: "b"
     },
     {
       question: "What is the correct connection for the LED to glow?",
       options: [
         "Long leg to +, short leg to –",
         "Both legs to –",
         "Long leg to –",
         "Short leg to +"
       ],
       answer: "a"
     },
     {
       question: "What powers the IR sensor?",
       options: ["The buzzer", "The LED", "The battery", "The switch"],
       answer: "c"
     },
     {
       question: "What is the function of the GND pin on the IR sensor?",
       options: [
         "Sends detection signal",
         "Connects to battery’s – terminal",
         "Controls LED brightness",
         "Makes the buzzer beep"
       ],
       answer: "b"
     },
     {
       question: "What happens when the IR sensor detects an object?",
       options: [
         "Circuit shuts off",
         "Battery charges",
         "LED and buzzer turn on",
         "Sensor turns off"
       ],
       answer: "c"
     },
     {
       question: "What type of light does the IR sensor use?",
       options: ["UV", "Yellow", "Infrared", "Blue"],
       answer: "c"
     },
     {
       question: "What is the unit of resistance?",
       options: ["Ampere", "Volt", "Ohm (Ω)", "Watt"],
       answer: "c"
     },
     {
       question: "What will happen if the LED is connected in reverse?",
       options: [
         "It will glow",
         "It will blink",
         "It will not glow",
         "It will make sound"
       ],
       answer: "c"
     },
     {
       question: "What could stop the circuit from working?",
       options: ["Loose wire", "Working IR sensor", "Bright light", "Using a buzzer"],
       answer: "a"
     },
     {
       question: "Which component glows to show detection?",
       options: ["Buzzer", "Capacitor", "LED", "Sensor lens"],
       answer: "c"
     },
     {
       question: "What is needed to turn the buzzer ON and make it produce sound?",
       options: ["Resistor", "Magnetic field", "Switch", "Capacitor"],
       answer: "c"
     },
     {
       question: "What might happen if you cover the IR sensor?",
       options: [
         "Sensor works faster",
         "Sensor stops detecting",
         "LED glows brighter",
         "Battery charges faster"
       ],
       answer: "b"
     },
     {
       question: "Which of these is NOT used in the security circuit?",
       options: ["IR sensor", "LED", "DC motor", "Buzzer"],
       answer: "c"
     },
   
   // class 5 msq 
   
     {
       question: "Which components are used in the security alarm circuit?",
       options: ["IR sensor", "LED", "Resistor", "Motor"],
       answer: ["a", "b", "c"]          // IR sensor, LED, Resistor
     },
     {
       question: "What could cause the LED to stop glowing?",
       options: [
         "Reversed LED connection",
         "Dead battery",
         "Loose wires",
         "Weak IR signal"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What happens when the IR sensor detects something?",
       options: [
         "OUT pin sends signal",
         "LED glows",
         "Buzzer sounds",
         "IR sensor turns off"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "Where are IR sensors used in real life?",
       options: [
         "Automatic doors",
         "Motion alarms",
         "Obstacle detection in robots",
         "Microwaves"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "How can you test if the IR sensor works?",
       options: [
         "Wave hand in front of it",
         "Remove resistor and test LED",
         "Check if buzzer sounds",
         "Use a magnet"
       ],
       answer: ["a", "c"]
     },
     {
       question: "What will happen if the OUT pin is not connected?",
       options: [
         "Buzzer still works",
         "LED and buzzer don’t turn on",
         "Only IR sensor glows",
         "Circuit breaks"
       ],
       answer: ["b", "d"]
     },
     {
       question: "Which statements are true for reversed LED connection?",
       options: [
         "LED won’t glow",
         "Circuit may still run buzzer",
         "Electricity flows backwards",
         "IR sensor stops working"
       ],
       answer: ["a", "b"]
     },
     {
       question: "What will happen if the buzzer is connected in reverse?",
       options: [
         "It may not work",
         "It will make a louder sound",
         "The circuit will break",
         "No sound"
       ],
       answer: ["a", "d"]
     },
     {
       question: "When no object is in front of the sensor:",
       options: [
         "OUT pin is LOW",
         "Buzzer is silent",
         "LED is OFF",
         "Sensor shuts down"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What makes the IR sensor useful in darkness?",
       options: [
         "It has a flashlight",
         "IR light works without sunlight",
         "Reflects light off objects",
         "Glows when detecting"
       ],
       answer: ["b", "c"]
     },
   
   //class5 assertion & Reason
   {
       question:
         "Assertion (A): A resistor protects the LED.<br>Reason (R): It controls the current in the circuit.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): A capacitor makes the LED stay on for a few seconds after turning off.<br>Reason (R): It slowly releases stored energy.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): If the LED is connected in reverse, it still glows.<br>Reason (R): Electricity flows only in one direction through an LED.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "d"
     },
     {
       question:
         "Assertion (A): A bigger resistor makes the LED glow brighter.<br>Reason (R): More resistance limits current, making LED dimmer.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "d"
     },
     {
       question:
         "Assertion (A): Removing the battery turns off the LED immediately.<br>Reason (R): The LED might stay on briefly because resistor can store charge.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "d" // Assertion is false; Reason is true (capacitor would store charge)
     }
   
       ],
       "6":[
         //class 6 mcq
     {
       question: "What is the main principle used in wireless power transfer?",
       options: ["Static electricity", "Electromagnetic induction", "Solar energy", "Chemical energy"],
       answer: "b"
     },
     {
       question: "Which component creates a magnetic field when electricity flows through it?",
       options: ["LED", "Resistor", "Coil", "Battery"],
       answer: "c"
     },
     {
       question: "Why is the receiver coil placed close to the transmitter coil?",
       options: [
         "To save space in the project",
         "To make the LED brighter by better energy transfer",
         "To cool down the transistor",
         "To connect wires easily"
       ],
       answer: "b"
     },
     {
       question: "Which of the following best describes what is inside a coil?",
       options: ["Plastic wire", "Loops of wire", "LED", "Magnet"],
       answer: "b"
     },
     {
       question: "What makes the LED glow without wires?",
       options: [
         "Capacitor spark",
         "Oscillating transistor",
         "Magnetic field from nearby coil",
         "Switch current"
       ],
       answer: "c"
     },
     {
       question: "What happens if the coils are too far apart?",
       options: [
         "Power increases",
         "LED glows brighter",
         "LED may not glow",
         "Battery charges faster"
       ],
       answer: "c"
     },
     {
       question: "What helps improve wireless power transfer?",
       options: [
         "Misalign the coils",
         "Use plastic wires",
         "Place coils close and aligned",
         "Add extra LED"
       ],
       answer: "c"
     },
     {
       question: "What role does the transistor play when the switch is turned ON?",
       options: [
         "It glows like an LED",
         "It blocks all current",
         "It helps create an oscillating current",
         "It breaks the circuit"
       ],
       answer: "c"
     },
     {
       question: "What powers the transmitter circuit?",
       options: ["LED", "Receiver coil", "9V Battery", "Diode"],
       answer: "c"
     },
     {
       question: "What happens when the switch is off in the transmitter?",
       options: [
         "LED glows",
         "Transistor stores energy",
         "Circuit breaks",
         "Magnetic field increases"
       ],
       answer: "c"
     },
     {
       question: "What is the best way to test if wireless power transmission is working in your project?",
       options: [
         "Check if wires are connected",
         "Feel if the coil is warm",
         "Observe if the LED glows without connection",
         "See if the battery is heavy"
       ],
       answer: "c"
     },
     {
       question: "Where is the LED placed in this project?",
       options: ["On the transmitter side", "On the receiver side", "Near the battery", "Before the transistor"],
       answer: "b"
     },
     {
       question: "What type of energy is transferred between coils?",
       options: ["Heat", "Magnetic field energy", "Chemical energy", "Gravitational"],
       answer: "b"
     },
     {
       question: "What does the LED glowing show in this project?",
       options: ["Battery is charged", "Wire is connected", "Wireless power transfer is working", "Coil is broken"],
       answer: "c"
     },
     {
       question: "What is the role of the receiver coil in this project?",
       options: [
         "It stores the battery power",
         "It creates sound signals",
         "It captures magnetic energy and powers the LED",
         "It connects to the transistor directly"
       ],
       answer: "c"
     },
   // class 6 msq
   
     {
       question: "Which components are needed to make a wireless power transfer circuit?",
       options: ["Transmitter coil", "Receiver coil", "Transistor", "LED"],
       answer: ["a", "b", "c", "d"]
     },
     {
       question: "Why does the LED glow without direct wires?",
       options: [
         "Receiver coil picks up magnetic energy",
         "Magnetic field is created by transmitter",
         "Battery connects directly to LED",
         "Transistor touches the LED"
       ],
       answer: ["a", "b"]
     },
     {
       question: "What affects how well wireless power is transferred?",
       options: [
         "Distance between coils",
         "Number of coil turns",
         "Coil alignment",
         "Battery color"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What helps to improve the efficiency of power transfer?",
       options: [
         "Placing coils very close",
         "Keeping coils properly aligned",
         "Adding more LEDs",
         "Using longer wires"
       ],
       answer: ["a", "b"]
     },
     {
       question: "What are the roles of a transistor in this circuit?",
       options: [
         "Switches current rapidly",
         "Helps generate magnetic field",
         "Glows like an LED",
         "Converts DC to AC-like signals"
       ],
       answer: ["a", "b", "d"]
     },
     {
       question: "Where are real-life applications of wireless power transmission used?",
       options: [
         "Wireless phone charging",
         "Gas stove",
         "Electric toothbrush",
         "Vacuum Cleaner"
       ],
       answer: ["a", "c"]
     },
     {
       question: "What may happen if coils are misaligned?",
       options: [
         "LED glows brightly",
         "Power transfer reduces",
         "Less magnetic field overlap",
         "Receiver overheats"
       ],
       answer: ["b", "c", "d"]
     },
     {
       question: "What are benefits of using capacitors in this project?",
       options: [
         "Boosts up Power Transmission",
         "Increases LED Brightness",
         "Reduces coil heat",
         "Decrease Resistance"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What does the receiver coil do?",
       options: [
         "Sends electricity",
         "Captures magnetic energy",
         "Transfers power to LED",
         "Blocks current flow"
       ],
       answer: ["b", "c"]
     },
     {
       question: "What might cause the LED to NOT glow in this project?",
       options: [
         "Dead battery",
         "Misaligned coils",
         "Weak magnetic field",
         "LED connected with resistor"
       ],
       answer: ["a", "b", "c"]
     },
   
   // class 6 assertion & reasoning
     {
       question: `Assertion (A): The LED glows without any wire connection.\nReason (R): Power is transferred via magnetic field between coils.`,
       options: [
         "Both A and R are true, and R explains A",
         "Both A and R are true, but R does not explain A",
         "A is true, R is false",
         "A is false, R is true"
       ],
       answer: "a"
     },
     {
       question: `Assertion (A): The transistor helps generate an alternating magnetic field.\nReason (R): It switches current on and off quickly.`,
       options: [
         "Both A and R are true, and R explains A",
         "Both A and R are true, but R does not explain A",
         "A is true, R is false",
         "A is false, R is true"
       ],
       answer: "a"
     },
     {
       question: `Assertion (A): Wireless power works only in sunlight.\nReason (R): Electrical energy can be converted into magnetic energy.`,
       options: [
         "Both A and R are true, and R explains A",
         "Both A and R are true, but R does not explain A",
         "A is true, R is false",
         "A is false, R is true"
       ],
       answer: "d"
     },
     {
       question: `Assertion (A): The coil creates a magnetic field when current passes.\nReason (R): Current flowing through loops of wire produces light energy.`,
       options: [
         "Both A and R are true, and R explains A",
         "Both A and R are true, but R does not explain A",
         "A is true, R is false",
         "A is false, R is true"
       ],
       answer: "c"
     },
     {
       question: `Assertion (A): Receiver coil must have two terminals to connect LED.\nReason (R): The two terminals of the coil acts as a Cathode and anode.`,
       options: [
         "Both A and R are true, and R explains A",
         "Both A and R are true, but R does not explain A",
         "A is true, R is false",
         "A is false, R is true"
       ],
       answer: "a"
     }
       ],
       "7":[
           //class 7 mcq
     {
       question: "What sensor is used to detect light in this project?",
       options: ["IR sensor", "Temperature sensor", "LDR", "Ultrasonic sensor"],
       answer: "c"
     },
     {
       question: "What happens to the LDR’s resistance in darkness?",
       options: [
         "It becomes low",
         "It becomes high",
         "It glows",
         "It creates sound"
       ],
       answer: "b"
     },
     {
       question: "Which microcontroller is used in the project?",
       options: ["Raspberry Pi", "IC555", "Arduino", "PLC"],
       answer: "c"
     },
     {
       question: "What happens to the LED during daytime?",
       options: ["Turns ON", "Turns OFF", "Flashes", "Makes sound"],
       answer: "b"
     },
     {
       question: "What does the analogRead() function in Arduino do?",
       options: [
         "Turns ON the LED",
         "Reads analog sensor values",
         "Starts the circuit",
         "Assigns pin mode"
       ],
       answer: "b"
     },
     {
       question: "Which Arduino pin is used to take LDR input?",
       options: ["D1", "Pin 13", "A0", "GND"],
       answer: "c"
     },
     {
       question: "What is the long leg of the LED called?",
       options: ["Cathode", "Ground", "Anode", "Source"],
       answer: "c"
     },
     {
       question: "What is the unit of light intensity?",
       options: ["Volt", "Lux", "Ohm", "Candela"],
       answer: "b"
     },
     {
       question: "Which Arduino function is used only once to set up pin modes?",
       options: ["loop()", "readValue()", "pinMode()", "setup()"],
       answer: "d"
     },
     {
       question: "What value range does analogRead() return?",
       options: ["0–255", "0–5", "0–1023", "1–10"],
       answer: "c"
     },
     {
       question: "What happens if the LED is connected in reverse polarity?",
       options: ["Glows more", "Becomes hot", "Will not glow", "Increases voltage"],
       answer: "c"
     },
     {
       question: "What powers the Arduino board?",
       options: ["LDR", "USB or battery", "LED", "Switch"],
       answer: "b"
     },
     {
       question: "Why is a resistor used with the LDR?",
       options: [
         "To charge the LDR",
         "To create a voltage divider",
         "To reduce brightness",
         "To glow"
       ],
       answer: "b"
     },
     {
       question: "What type of signal does the LDR give to the Arduino?",
       options: ["Digital only", "Analog", "Pulse", "Binary"],
       answer: "b"
     },
     {
       question: "Where can smart lighting be used?",
       options: ["Inside laptops", "Roads and highways", "Radio towers", "Headphones"],
       answer: "b"
     },
   //class 7 msq
   
     {
       question: "What causes the LED to turn ON in this project?",
       options: [
         "Light level drops below threshold",
         "LDR detects darkness",
         "Arduino gets input below threshold",
         "LED is reversed"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "Which are input components in the circuit?",
       options: ["LDR", "Resistor", "LED", "Switch"],
       answer: ["a", "d"]
     },
     {
       question: "Why is the resistor used with the LDR?",
       options: [
         "It creates a voltage divider",
         "Helps Arduino to take accurate readings",
         "Acts as a capacitor",
         "Makes the LED blink"
       ],
       answer: ["a", "b"]
     },
     {
       question: "What can cause the LED not to glow?",
       options: [
         "Incorrect LED polarity",
         "LDR disconnected",
         "Arduino not powered",
         "Threshold set too high"
       ],
       answer: ["a", "b", "c", "d"]
     },
     {
       question: "What are real-life uses of smart lighting systems?",
       options: [
         "Smart cities",
         "Highways",
         "Street vending machines",
         "Home automation"
       ],
       answer: ["a", "b", "d"]
     },
     {
       question: "What are true about LDRs?",
       options: [
         "Detect light",
         "Analog sensor",
         "Resistance increases in darkness",
         "Has positive and negative terminals"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What happens when light increases?",
       options: [
         "Resistance of LDR decreases",
         "Arduino gets a low analog value",
         "LED turns OFF",
         "Voltage increases across LDR"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What is Arduino responsible for?",
       options: [
         "Reading LDR values",
         "Comparing threshold",
         "Powering LDR directly",
         "Sending output to LED"
       ],
       answer: ["a", "b", "d"]
     },
     {
       question: "What happens when threshold is set too low in code?",
       options: [
         "LED won’t turn on even in dim light",
         "LED turns ON in full light",
         "Arduino doesn’t read LDR",
         "Arduino resets"
       ],
       answer: ["a"]
     },
     {
       question: "Which components are involved in light sensing in this project?",
       options: ["LDR", "Resistor", "Breadboard", "A0 Pin"],
       answer: ["a", "b", "d"]
     },
   // class 7 assertion & reasoning
   
     {
       question:
         "Assertion (A): The LED glows when it’s dark.<br>Reason (R): Arduino turns ON the LED if light level is below threshold.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): LDR sends digital signal to Arduino.<br>Reason (R): LDR behaves like an analog sensor.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "d"
     },
     {
       question:
         "Assertion (A): Arduino needs a power source to operate.<br>Reason (R): Arduino can control the LED without power.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "c"
     },
     {
       question:
         "Assertion (A): Reversing the LED will stop it from glowing.<br>Reason (R): LED has specific cathode and anode.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): Resistor acts as a voltage divider when placed with LDR.<br>Reason (R): Resistors act as light sensors.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "c"
     }
       ],
       "8":[
           //class 8 mcq
     {
       question: "What type of wave does the HC-SR04 ultrasonic sensor use?",
       options: ["Infrared", "Electric", "Sound", "Light"],
       answer: "c"
     },
     {
       question: "Which Arduino function is used to display output on LCD?",
       options: ["analogRead()", "lcd.print()", "Serial.begin()", "delay()"],
       answer: "b"
     },
     {
       question: "What is the role of the TRIG pin?",
       options: ["Displays output", "Powers the sensor", "Sends signal pulse", "Stores delay"],
       answer: "c"
     },
     {
       question: "What value is stored in the duration variable?",
       options: ["Brightness of screen", "Time taken for echo to return", "Distance in cm", "Sensor pin value"],
       answer: "b"
     },
     {
       question: "Which pins are used to connect the I2C LCD?",
       options: ["A0 and A1", "SDA and SCL (A4, A5)", "D9 and D10", "GND and VCC"],
       answer: "b"
     },
     {
       question: "Which function measures the time echo is HIGH?",
       options: ["lcd.print()", "pulseIn()", "digitalWrite()", "Serial.print()"],
       answer: "b"
     },
     {
       question: "Why is time divided by 2 in the distance formula?",
       options: ["Because LCD needs two columns", "To reduce speed", "To calculate one-way trip", "Because of microseconds"],
       answer: "c"
     },
     {
       question: "What unit is used to show distance on LCD?",
       options: ["Meters", "Microseconds", "Centimeters", "Volts"],
       answer: "c"
     },
     {
       question: "What happens when the object comes closer to the sensor?",
       options: ["Distance reading increases", "LCD shuts down", "Echo takes longer", "Duration becomes shorter"],
       answer: "d"
     },
     {
       question: "What is the full display size of a 16x2 LCD?",
       options: ["32 characters total", "16 characters total", "2 columns", "8 characters per row"],
       answer: "a"
     },
     {
       question: "Which Arduino pins are used to connect the sensor's TRIG and ECHO?",
       options: ["A0, A1", "Pin 9, Pin 10", "GND, VCC", "SDA, SCL"],
       answer: "b"
     },
     {
       question: "What is the function of lcd.setCursor(0,1)?",
       options: ["Set LCD brightness", "Start Arduino code", "Place text on second row", "Clear LCD"],
       answer: "c"
     },
     {
       question: "Which library is needed for the I2C LCD to work?",
       options: ["Servo.h", "IRremote.h", "LiquidCrystal_I2C.h", "String.h"],
       answer: "c"
     },
     {
       question: "What is the range of the HC-SR04 sensor?",
       options: ["2–400 cm", "0–5 m", "0–500 cm", "1–1000 m"],
       answer: "a"
     },
     {
       question: "What does lcd.clear() help with?",
       options: ["Resets Arduino", "Turns off sensor", "Avoids overlapping text", "Sets contrast"],
       answer: "c"
     },
   
   //class 8 msq
     {
       question: "What are essential components in this distance measurement project?",
       options: [
         "Arduino UNO",
         "Ultrasonic Sensor",
         "LCD with I2C",
         "LDR"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "What happens if an object moves closer to the sensor?",
       options: [
         "Echo time reduces",
         "Distance reading decreases",
         "LCD updates faster",
         "Object may not be detected if soft"
       ],
       answer: ["a", "b", "d"]
     },
     {
       question: "What may cause incorrect distance readings?",
       options: [
         "Loose wiring",
         "Bright light",
         "Soft/curved surface",
         "Wrong LCD address"
       ],
       answer: ["a", "c", "d"]
     },
     {
       question: "Which are true facts about LCD with I2C?",
       options: [
         "Shows measured distance",
         "Uses 8 data pins",
         "Requires special library",
         "Uses SDA/SCL"
       ],
       answer: ["a", "c", "d"]
     },
     {
       question: "What are real‑life applications of ultrasonic distance measurement?",
       options: [
         "Parking sensors",
         "Smart faucets",
         "Obstacle‑avoiding robots",
         "Audio players"
       ],
       answer: ["a", "b", "c"]
     },
     {
       question: "Why is the time divided by 2 in the distance formula?",
       options: [
         "To calculate one‑way distance",
         "To slow the signal",
         "Because echo travels to and fro",
         "To match LCD screen size"
       ],
       answer: ["a", "c"]
     },
     {
       question: "What may happen if you interchange TRIG and ECHO pins?",
       options: [
         "Code runs fine",
         "Distance becomes zero",
         "Sensor does not respond",
         "No echo is received"
       ],
       answer: ["b", "c", "d"]
     },
     {
       question: "Which Arduino functions are needed in this project?",
       options: [
         "lcd.print()",
         "pulseIn()",
         "analogWrite()",
         "lcd.setCursor()"
       ],
       answer: ["a", "b", "d"]
     },
     {
       question: "What may happen if delay(500) is removed?",
       options: [
         "LCD flickers",
         "Sensor stops working",
         "Display updates too fast",
         "Object moves slowly"
       ],
       answer: ["a", "c"]
     },
     {
       question: "What variables or values affect the accuracy of distance?",
       options: [
         "Speed of sound",
         "Time delay",
         "Echo duration",
         "Battery voltage"
       ],
       answer: ["a", "b", "c", "d"]
     },
   // class 8 a&R
     {
       question:
         "Assertion (A): The ultrasonic sensor detects distance using sound.<br>Reason (R): Sound travels to the object and reflects back.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): The ECHO pin should be connected to OUTPUT.<br>Reason (R): It sends the reflected wave back to TRIG pin.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "d"
     },
     {
       question:
         "Assertion (A): LCD with I2C reduces wiring complexity.<br>Reason (R): It uses only SDA and SCL pins for data transfer.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): The lcd.setCursor(0,0) command moves the cursor to the top‑left.<br>Reason (R): Cursor (0,1) refers to row 1, column 0.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "a"
     },
     {
       question:
         "Assertion (A): Resistor acts as a voltage divider when placed with LDR.<br>Reason (R): Resistors act as light sensors.",
       options: [
         "Both A and R are true, and R explains A.",
         "Both A and R are true, but R does not explain A.",
         "A is true, R is false.",
         "A is false, R is true."
       ],
       answer: "c"
     }
       ],
       "9":[
           
       ],
     "10":[/* same pattern */]
  };
  
  // Get student info and validate
  const student = JSON.parse(localStorage.getItem("studentInfo"));
  if (!student || !student.className) {
    alert("Student info not found. Redirecting...");
    window.location.href = "index.html";
  }
  
  const questions = questionsByClass[student.className];
  const container = document.getElementById("questions-container");
  
  // Create and add timer display
  const timerElement = document.createElement("div");
  timerElement.id = "timer";
  timerElement.style = "font-size: 20px; color: #fff; margin: 10px 0px; border: 2px solid black; border-radius: 17px; width: 205px; padding: 10px; background-color: red;";
  container.parentNode.insertBefore(timerElement, container);
  
  // Render questions with section headings
  questions.forEach((q, i) => {
    const isMulti = Array.isArray(q.answer);
  
    // Add section headings at specific question indices
    if (i === 0) {
      const yellowHeading = document.createElement("div");
      yellowHeading.textContent = "Yellow Paper: Multiple Choice Questions (Single Correct)";
      yellowHeading.className = "section-heading yellow";
      container.appendChild(yellowHeading);
    }
  
    if (i === 15) {
      const pinkHeading = document.createElement("div");
      pinkHeading.textContent = "Pink Paper: Section 1 : Multiple Selection Questions (Multiple Correct)";
      pinkHeading.className = "section-heading pink";
      container.appendChild(pinkHeading);
    }
  
    if (i === 25) {
      const pinkHeading = document.createElement("div");
      pinkHeading.textContent = "Pink Paper: Section 2: Assertion and Reasoning Questions";
      pinkHeading.className = "section-heading pink";
      container.appendChild(pinkHeading);
    }
  
    // Create question block
    const div = document.createElement("div");
    div.className = "question-block";
    div.innerHTML = `<p>${i + 1}. ${q.question}</p>`;
  
    // Add options
    q.options.forEach((opt, j) => {
      const letter = String.fromCharCode(65 + j); // A, B, C, D
      const value = String.fromCharCode(97 + j);  // a, b, c, d
      const id = `q${i}_${value}`;
  
      div.innerHTML += `
        <label class="option-label" for="${id}">
          <input type="${isMulti ? "checkbox" : "radio"}"
                 name="q${i}${isMulti ? "[]" : ""}"
                 value="${value}" id="${id}">
          <span class="option-letter">${letter}.</span> ${opt}
        </label>
      `;
    });
  
    container.appendChild(div);
  });
  
  // Timer functionality
  let timeLeft = 60 * 60; // 60 minutes in seconds
  let visibilityTimer = null;
  
  const countdown = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = `⏳ Time Left: ${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
    timeLeft--;
  
    if (timeLeft < 0) {
      clearInterval(countdown);
      timerElement.textContent = "⏰ Time's up! Auto-submitting...";
      autoSubmit();
    }
  }, 1000);
  
  // Form submission handler
  document.getElementById("quiz-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    clearInterval(countdown);
    clearTimeout(visibilityTimer);
    
    const formData = new FormData(this);
    const answers = questions.map((q, i) =>
      Array.isArray(q.answer) ? formData.getAll(`q${i}[]`) : formData.get(`q${i}`)
    );
  
    try {
      const res = await fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...student, answers }),
      });
  
      const data = await res.json();
      alert(`Quiz submitted! You scored: ${data.score}/${data.totalMarks || questions.length}`);
      window.location.href = "index.html";
    } catch (error) {
      alert("Error submitting quiz. Please try again.");
      console.error("Submission error:", error);
    }
  });
  
  // Auto-submit function
  async function autoSubmit() {
    const form = document.getElementById("quiz-form");
    const formData = new FormData(form);
    const answers = questions.map((q, i) =>
      Array.isArray(q.answer) ? formData.getAll(`q${i}[]`) : (formData.get(`q${i}`) || "")
    );
  
    try {
      const res = await fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...student, answers }),
      });
  
      const data = await res.json();
      alert(`Quiz submitted! You scored: ${data.score}/${data.totalMarks || questions.length}`);
      window.location.href = "index.html";
    } catch (error) {
      alert("Error submitting quiz.");
      console.error("Auto-submission error:", error);
    }
  }
  
  // Tab-switch detection
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      timerElement.textContent = "⚠️ You switched tabs! Return within 5 seconds or quiz will auto-submit.";
      visibilityTimer = setTimeout(() => {
        clearInterval(countdown);
        timerElement.textContent = "🚫 Quiz auto-submitted due to tab switch.";
        autoSubmit();
      }, 5000);
    } else {
      if (visibilityTimer) {
        clearTimeout(visibilityTimer);
        visibilityTimer = null;
        // Restore timer display
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `⏳ Time Left: ${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
      }
    }
  });