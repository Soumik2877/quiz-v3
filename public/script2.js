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
      answer: ["a","b","c"]
    },
    {
      question: "How can you make the LED glow dimmer?",
      options: [
        "Use a bigger resistor",
        "Use a weaker battery",
        "Add a capacitor",
        "Add another LED in series"
      ],
      answer: ["a","b","d"]
    },
    {
      question: "What does a capacitor do in a circuit?",
      options: [
        "Stores and releases electricity",
        "Delays turning off of LED",
        "Lights up by itself",
        "Makes sound"
      ],
      answer: ["a","b"]
    },
    {
      question: "What happens when you press a push button in a LED circuit with capacitor in it?",
      options: [
        "Circuit completes",
        "Capacitor charges",
        "LED glows",
        "Resistor stores energy"
      ],
      answer: ["a","b","c"]
    },
    {
      question: "What happens if no resistor is used?",
      options: [
        "LED glows brighter",
        "LED may burn out",
        "Too much current flows",
        "Capacitor stops working"
      ],
      answer: ["a","b","c"]
    },
    {
      question: "What happens when the capacitor size increases?",
      options: [
        "LED blinks faster",
        "LED stays on longer",
        "LED gets brighter",
        "LED turns off quicker"
      ],
      answer: ["b"]
    },
    {
      question: "How can you extend the LED glow time after switch is released?",
      options: [
        "Use a larger capacitor",
        "Use a 9V battery",
        "Use a push button",
        "Use a smaller resistor"
      ],
      answer: ["a"]
    },
    {
      question: "Why is the resistor connected in series with the LED?",
      options: [
        "To protect LED",
        "To store electricity",
        "To limit current",
        "To increase resistance"
      ],
      answer: ["a","c"]
    },
    {
      question: "What can cause an LED to glow dimmer in a series connection?",
      options: [
        "Each LED shares current",
        "More LEDs added",
        "Voltage divided",
        "Capacitor not charged"
      ],
      answer: ["a","c"]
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
      question: "Assertion (A): Removing the battery turns off the LED immediately when a capacitor is added in a circuit.<br>Reason (R): The LED might stay on briefly because capacitor can store charge.",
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
    options: ["Resistor", "Magnetic field", "IR detection", "Capacitor"],
    answer: "c"
  },
  {
    question: "What might happen if you cover the IR sensor?",
    options: [
      "Sensor works faster",
      "Sensor is always detecting",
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
    answer: ["b", "c"]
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
    answer: ["a"]
  },
  {
    question: "What may happen if coils are misaligned?",
    options: [
      "LED glows brightly",
      "Power transfer reduces",
      "Less magnetic field overlap",
      "Receiver overheats"
    ],
    answer: ["b", "c"]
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
    answer: "d"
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
    answer: ["a"]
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
    answer: ["a", "b", "c"]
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
    answer: ["a", "b", "c","d"]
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
    answer: ["b"]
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
    answer: ["a", "b"]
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
      "Assertion (A): The ECHO pin should be connected to INPUT.<br>Reason (R): It recieves the reflected wave back from the TRIG pin.",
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
      "Assertion (A): Only Resistor increases the accuracy when placed with Ultrasonic.<br>Reason (R): We don't need a resistor with Ultrasonic Sensor when connected with 5V of Arduino.",
    options: [
      "Both A and R are true, and R explains A.",
      "Both A and R are true, but R does not explain A.",
      "A is true, R is false.",
      "A is false, R is true."
    ],
    answer: "d"
  }
    ],
    "9":[

      //MCQ[1-15]
      {
        question: "What gas types can the MQ2 sensor detect?",
        options: ["LPG", "Methane", "Smoke", "All of the above"],
        answer: "d"
      },
      {
        question: "What kind of output does MQ2 give in analog mode?",
        options: ["Digital 0/1", "PWM", "Voltage proportional to gas level", "Temperature"],
        answer: "c"
      },
      {
        question: "Which ESP32 function reads analog input?",
        options: ["analogRead()", "read()", "digitalRead()", "read_adc()"],
        answer: "a"
      },
      {
        question: "Which GPIO pin is used in this project for the LED?",
        options: ["GPIO 27", "GPIO 34", "GPIO 26", "GPIO 25"],
        answer: "c"
      },
      {
        question: "What is the use of sleep(1) in the loop?",
        options: ["Pause 1 min", "Pause 1 sec", "Stop code", "Reboot ESP32"],
        answer: "b"
      },
      {
        question: "What does the buzzer indicate in this project?",
        options: ["Fire alert", "Network connection", "Gas leakage", "Motion detection"],
        answer: "c"
      },
      {
        question: "What voltage does the MQ2 operate on typically?",
        options: ["3.3V", "12V", "5V", "Both A and C depending on version"],
        answer: "d"
      },
      {
        question: "What is a safe gas sensor reading below the threshold?",
        options: ["Above 2000", "Below threshold", "Equal to 1023", "Always 0"],
        answer: "b"
      },
      {
        question: "What is the range of ADC.read() in ESP32?",
        options: ["0–1023", "0–255", "0–4095", "0–1"],
        answer: "c"
      },
      {
        question: "Why do we use a resistor with the LED?",
        options: ["Increase brightness", "Control power", "Limit current", "It’s optional"],
        answer: "c"
      },
      {
        question: "Which port is the MQ2 connected to in this project?",
        options: ["UART", "SPI", "I2C", "Analog GPIO"],
        answer: "d"
      },
      {
        question: "Which pin in ESP32 supports analog input?",
        options: ["GPIO 2", "GPIO 34", "GPIO 15", "GPIO 5"],
        answer: "b"
      },
      {
        question: "What does gas_sensor.read() return?",
        options: ["Temperature", "Gas concentration", "Voltage", "Analog value (0–4095)"],
        answer: "d"
      },
      {
        question: "Why is calibration important for MQ2?",
        options: ["Color coding", "Accuracy", "Voltage division", "LED blinking"],
        answer: "b"
      },
      {
        question: "What could be a reason for false gas alerts?",
        options: ["Sensor heat-up", "Low power", "Noise", "All of the above"],
        answer: "d"
      },
      //MSQ(16-25)
      {
        question: "Which of the following gases can be detected using the MQ2 gas sensor?",
        options: [
          "Methane (CH4)",
          "Hydrogen (H2)",
          "Carbon Monoxide (CO)",
          "Nitrogen Dioxide (NO2)"
        ],
        answer: ["a", "b", "c"]
      },
      {
        question: "Which features make ESP32 suitable for a gas leak detection system?",
        options: [
          "Built-in Wi-Fi for remote alerts",
          "Dual-core processing for multitasking",
          "Built-in analog gas sensing",
          "Low power sleep modes for battery efficiency"
        ],
        answer: ["a", "b", "d"]
      },
      {
        question: "What components are typically needed to build a basic gas leak detection system using MQ2 and ESP32?",
        options: [
          "MQ2 Gas Sensor",
          "ESP32 Development Board",
          "Buzzer or Alarm",
          "Servo Motor"
        ],
        answer: ["a", "b", "c"]
      },
      {
        question: "What are some possible outputs/actions triggered when gas leakage is detected?",
        options: [
          "Activate buzzer or alarm",
          "Send email or SMS alert",
          "Turn off ventilation fans",
          "Display warning on OLED/LCD screen"
        ],
        answer: ["a", "b", "d"]
      },
      {
        question: "Which precautions must be taken while using MQ2 sensor in a real-world application?",
        options: [
          "Preheat the sensor before use",
          "Avoid exposure to high humidity",
          "Place it in a completely sealed enclosure",
          "Avoid placing near airflow sources like fans"
        ],
        answer: ["a", "b", "d"]
      },
      {
        question: "Which communication methods can be used to send gas leak alerts from ESP32?",
        options: [
          "Wi-Fi (via HTTP/MQTT)",
          "Bluetooth Low Energy (BLE)",
          "Zigbee Module",
          "LoRa Module"
        ],
        answer: ["a", "b"]
      },
      {
        question: "Which of the following are analog or digital characteristics of MQ2 sensor?",
        options: [
          "Provides analog voltage output",
          "Has internal microcontroller for signal processing",
          "Can be connected to ESP32 ADC pin",
          "Provides digital threshold for detecting presence of gas"
        ],
        answer: ["a", "c", "d"]
      },
      {
        question: "What are the possible safety applications of gas leak detection systems?",
        options: [
          "Detect gas leaks in kitchens and industries",
          "Monitor CO2 levels in agriculture",
          "Trigger automatic ventilation systems",
          "Avoid chemical fire hazards"
        ],
        answer: ["a", "c", "d"]
      },
      {
        question: "Which sensors other than MQ2 can also be used for gas detection?",
        options: [
          "MQ5",
          "MQ135",
          "BMP180",
          "MQ7"
        ],
        answer: ["a", "b", "d"]
      },
      {
        question: "What factors can affect the accuracy and reliability of MQ2 readings?",
        options: [
          "Ambient temperature and humidity",
          "Sensor aging and wear",
          "Clean power supply",
          "DigitalWrite on analog pins"
        ],
        answer: ["a", "b", "c"]
      },
      {
        question:
          "Assertion (A): MQ2 sensor can detect gases like methane, propane, and hydrogen.<br>Reason (R): MQ2 is a metal oxide semiconductor sensor designed to detect a wide range of combustible gases.",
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
          "Assertion (A): The ESP32 microcontroller cannot read analog values directly from the MQ2 sensor.<br>Reason (R): ESP32 lacks ADC (Analog-to-Digital Converter) pins.",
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
          "Assertion (A): The MQ2 sensor requires a preheating time before providing accurate readings.<br>Reason (R): The internal heating element of the MQ2 sensor must stabilize to detect gases effectively.",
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
          "Assertion (A): A gas leak detection system using ESP32 and MQ2 can trigger real-time alerts over Wi-Fi.<br>Reason (R): ESP32 supports Wi-Fi and can send data using protocols like HTTP or MQTT.",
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
          "Assertion (A): Placing the MQ2 sensor directly in the airflow of a fan improves gas detection.<br>Reason (R): Fans help circulate gas evenly around the sensor.",
        options: [
          "Both A and R are true, and R explains A.",
          "Both A and R are true, but R does not explain A.",
          "A is true, R is false.",
          "A is false, R is true."
        ],
        answer: "d"
      }
    ],
  "10":[
    {
      question: "What does the DHT11 sensor measure?",
      options: ["CO2", "Light", "Temperature & Humidity", "Motion"],
      answer: "c"
    },
    {
      question: "Which pin on ESP32 is used in this project for data?",
      options: ["GPIO 2", "GPIO 4", "GPIO 22", "GPIO 15"],
      answer: "b"
    },
    {
      question: "How many wires does a DHT11 sensor have?",
      options: ["2", "3 or 4", "6", "5"],
      answer: "b"
    },
    {
      question: "What is the use of a pull-up resistor on the data pin?",
      options: ["Increase power", "Pull voltage low", "Maintain stable signal"],
      answer: "c"
    },
    {
      question: "What unit is used to measure humidity?",
      options: ["°C", "mg/L", "Lux", "% (percent)"],
      answer: "d"
    },
    {
      question: "What unit is used for temperature in this project?",
      options: ["Kelvin", "°C", "°F", "Bars"],
      answer: "b"
    },
    {
      question: "Which function triggers sensor measurement in MicroPython?",
      options: ["read()", "measure()", "sense()", "detect()"],
      answer: "b"
    },
    {
      question: "What library do we use to interact with the DHT11 in MicroPython?",
      options: ["dht.py", "temp.h", "sensor.json", "i2c.h"],
      answer: "a"
    },
    {
      question: "What happens if you skip the sleep() delay?",
      options: ["No display", "Sensor overheats", "Readings become unstable"],
      answer: "c"
    },
    {
      question: "What is the operating voltage range of DHT11?",
      options: ["9–12V", "3–5V", "6–9V", "1.8V"],
      answer: "b"
    },
    {
      question: "What is a major limitation of DHT11 over DHT22?",
      options: ["Less accurate", "Bigger size", "More power", "No temperature support"],
      answer: "a"
    },
    {
      question: "What is the best delay time between readings?",
      options: ["1 ms", "10 sec", "2 sec", "30 sec"],
      answer: "c"
    },
    {
      question: "Why do we use try...except block here?",
      options: ["Faster code", "Avoid sensor error crash", "Shorter syntax", "Loop skip"],
      answer: "b"
    },
    {
      question: "What is the purpose of sensor.temperature()?",
      options: ["Reads analog pin", "Reads °C value", "Sets PWM", "Connects Wi-Fi"],
      answer: "b"
    },
    {
      question: "How does ESP32 receive DHT11 data?",
      options: ["I2C", "Analog pin", "Single digital pin", "Bluetooth"],
      answer: "c"
    },

    //MSQ(16-25)
    {
      question: "Which of the following are features of the ESP32 microcontroller?",
      options: [
        "Built-in Wi-Fi and Bluetooth",      // a
        "Dual-core processor",              // b
        "16-bit architecture",              // c
        "Multiple GPIO pins"                // d
      ],
      answer: ["a", "b", "d"]
    },
    {
      question: "What are the characteristics of the DHT11 sensor?",
      options: [
        "Measures both temperature and humidity", // a
        "Operates on I2C communication protocol", // b
        "Provides digital output",                // c
        "Requires a pull-up resistor on the data line" // d
      ],
      answer: ["a", "c", "d"]
    },
    {
      question: "When building a temperature and humidity monitoring device with ESP32 and DHT11, which components are typically required?",
      options: [
        "ESP32 development board",  // a
        "DHT11 sensor",             // b
        "Jumper wires",             // c
        "Stepper motor"             // d
      ],
      answer: ["a", "b", "c"]
    },
    {
      question: "Which of the following pins on the ESP32 can be used to connect a DHT11 sensor's data pin?",
      options: [
        "GPIO2",     // a
        "GPIO4",     // b
        "GPIO15",    // c
        "GPIO34"     // d (input-only)
      ],
      answer: ["a", "b", "c"]
    },
    {
      question: "In a typical Arduino sketch for ESP32 and DHT11, which libraries might be used?",
      options: [
        "DHT.h",             // a
        "Adafruit_Sensor.h", // b
        "Servo.h",           // c
        "WiFi.h"             // d
      ],
      answer: ["a", "b", "d"]
    },
    {
      question: "Which of the following are potential limitations of the DHT11 sensor?",
      options: [
        "Lower accuracy compared to DHT22", // a
        "Limited sampling rate (~1Hz)",     // b
        "Narrower humidity and temperature range", // c
        "Measures atmospheric pressure"     // d
      ],
      answer: ["a", "b", "c"]
    },
    {
      question: "When using DHT11 with ESP32 to display readings on a serial monitor, what must be done in the code?",
      options: [
        "Initialize the serial connection using Serial.begin()", // a
        "Use DHT.readTemperature() and DHT.readHumidity() functions", // b
        "Set pinMode for the data pin", // c
        "Call analogRead() for temperature" // d
      ],
      answer: ["a", "b", "c"]
    },
    {
      question: "Which applications can be built using ESP32 and DHT11 together?",
      options: [
        "Weather station",           // a
        "Smart greenhouse monitoring", // b
        "Room environment logger",   // c
        "RFID-based door access control" // d
      ],
      answer: ["a", "b", "c"]
    },
    {
      question: "What precautions should be taken when using DHT11 in a real-world environment?",
      options: [
        "Protect the sensor from water or condensation", // a
        "Avoid placing the sensor near heat sources", // b
        "Power the sensor with 12V DC", // c
        "Calibrate the readings if precise data is needed" // d
      ],
      answer: ["a", "b", "d"]
    },
    {
      question: "Which statements are true about ESP32’s advantage in IoT projects over Arduino UNO?",
      options: [
        "ESP32 has built-in Wi-Fi/Bluetooth; UNO requires external modules", // a
        "ESP32 has more GPIOs and higher processing speed", // b
        "UNO supports multithreading; ESP32 does not", // c
        "ESP32 can run on lower power modes ideal for battery-powered projects" // d
      ],
      answer: ["a", "b", "d"]
    },

    //A&R 26-30
    {
      question:
        "Assertion (A): ESP32 is more suitable than Arduino UNO for wireless IoT applications.<br>Reason (R): ESP32 has built-in Wi-Fi and Bluetooth capabilities.",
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
        "Assertion (A): DHT11 is a highly accurate temperature and humidity sensor.<br>Reason (R): It has a wide range of measurement and a high resolution.",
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
        "Assertion (A): DHT11 communicates using a digital single-wire protocol.<br>Reason (R): The sensor uses the I2C communication interface for data transfer.",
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
        "Assertion (A): Using a pull-up resistor on the DHT11 data line ensures reliable communication.<br>Reason (R): The pull-up resistor helps maintain a stable HIGH state when the line is not driven LOW.",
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
        "Assertion (A): ESP32 can operate in deep sleep mode to save power.<br>Reason (R): ESP32 has multiple power management modes including light sleep, deep sleep, and hibernation.",
      options: [
        "Both A and R are true, and R explains A.",
        "Both A and R are true, but R does not explain A.",
        "A is true, R is false.",
        "A is false, R is true."
      ],
      answer: "a"
    }
  ]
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
//   const timerElement = document.createElement("div");
//   timerElement.id = "timer";
//   timerElement.style = "font-size: 20px; color: #fff; margin: 10px 0px; border: 2px solid black; border-radius: 17px; width: 205px; padding: 10px; background-color: red;";
//   container.parentNode.insertBefore(timerElement, container);

 // Timer functionality
 let timeLeft = 30 * 60; // 60 minutes in seconds
 let visibilityTimer = null;
 
 const countdown = setInterval(() => {
   const minutes = Math.floor(timeLeft / 60);
   const seconds = timeLeft % 60;
   timerElement.textContent = `⏳ ${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
   timeLeft--;
 
   if (timeLeft < 0) {
     clearInterval(countdown);
     timerElement.textContent = "⏰ Time's up! Auto-submitting...";
     autoSubmit();
   }
 },1000);

const timerElement = document.createElement("div");
timerElement.id = "timer";
timerElement.style = `
  position: fixed;
    top: 40px;
    left: 20px;
    z-index: 9999;
    font-size: 37px;
    color: rgb(255, 255, 255);
    border: 2px solid black;
    border-radius: 17px;
    width: 255px;
    padding: 36px;
    background-color: #c111f8;
    text-align: center;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 4px 10px;
`;
document.body.appendChild(timerElement); // Add to body for floating effect

const warningElement = document.createElement("div");
warningElement.id = "tab-change-warning";
warningElement.textContent = `Warning!! Dont change tab else your quiz will be auto-submitted`;
warningElement.style = `position: fixed;
    top: 175px;
    left: 20px;
    z-index: 9999;
    font-size: 17px;
    color: rgb(255, 255, 255);
    border: 2px solid black;
    border-radius: 17px;
    width: 255px;
    padding: 36px;
    background-color: red;
    text-align: center;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 4px 10px;
`;
document.body.appendChild(warningElement);
  
//CALCULATOR STARTS HERE

// Create floating calculator container
const calcContainer = document.createElement("div");
calcContainer.id = "calc-container";
calcContainer.innerHTML = `
  <div id="calc-header">Calculator</div>
  <input type="text" id="calc-display" disabled />
  <div id="calc-buttons">
    ${["7","8","9","/", "4","5","6","*", "1","2","3","-", "0",".","=","+"].map(char =>
      `<button class="calc-btn">${char}</button>`
    ).join("")}
    <button id="calc-clear">C</button>
  </div>
`;
document.body.appendChild(calcContainer);

// Add styles
const style = document.createElement("style");
style.textContent = `

  #calc-container {
    position: fixed;
    top: 305px;
    left: 20px;
    width: 255px;
    background: #7d0a05;
    border: 2px solid black;
    border-radius: 17px;
    padding: 36px;
    font-family: sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 9999;
  }
  #calc-header {
    font-weight: bold;
    text-align: center;
    margin-bottom: 5px;
    color: aliceblue;
  }
  #calc-display {
    width: 100%;
    height: 30px;
    font-size: 18px;
    margin-bottom: 10px;
    text-align: right;
    padding-right: 5px;
    border: 1px solid black;
    color: aliceblue;
  }
  #calc-buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 5px;
  }
  .calc-btn, #calc-clear {
    padding: 10px;
    font-size: 16px;
    border: none;
    background: #5aed53;
    border-radius: 5px;
    cursor: pointer;
    
  }
  .calc-btn:hover, #calc-clear:hover {
    background: #ccc;
  }
`;
document.head.appendChild(style);

// Calculator logic
let calcDisplay = '';
document.querySelectorAll(".calc-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;
    if (val === "=") {
      try {
        calcDisplay = eval(calcDisplay).toString();
      } catch {
        calcDisplay = "Error";
      }
    } else {
      calcDisplay += val;
    }
    document.getElementById("calc-display").value = calcDisplay;
  });
});
document.getElementById("calc-clear").addEventListener("click", () => {
  calcDisplay = "";
  document.getElementById("calc-display").value = "";
});

//calculator ends here

//Sticky notes start here
const notePad = document.createElement("textarea");
notePad.placeholder = "Scratchpad...";
notePad.style = `
  position: fixed;
    top: 461px;
    right: 20px;
    width: 311px;
    height: 205px;
    ndex: 9999;
    border: 2px solid rgb(0, 0, 0);
    border-radius: 10px;
    padding: 10px;
    resize: none;
    background: rgb(253, 249, 196);
    font-family: monospace;
`;
document.body.appendChild(notePad);

//Sticky notes end here

  // Create question status tracker
  const statusTracker = document.createElement("div");
  statusTracker.id = "status-tracker";
  statusTracker.style = `
    position: fixed;
    top: 20px;
    right: 20px;
    width: 300px;
    background: #f8f9fa;
    border: 2px solid black;
    border-radius: 10px;
    padding: 15px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    z-index: 1000;
    max-height: 80vh;
    overflow-y: auto;
    margin-top: 20px;
  `;
  
  statusTracker.innerHTML = `
    <h3 style="margin: 0 0 15px 0; color: #333; font-size: 16px;">Question Status</h3>
    <div id="status-summary" style="margin-bottom: 15px;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>Answered:</span> <span id="answered-count" style="color: #28a745; font-weight: bold;">0</span>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>Not Answered:</span> <span id="not-answered-count" style="color: #dc3545; font-weight: bold;">${questions.length}</span>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>Marked for Review:</span> <span id="review-count" style="color: #ffc107; font-weight: bold;">0</span>
      </div>
    </div>
    <div id="question-grid" style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px;"></div>
  `;
  
  document.body.appendChild(statusTracker);
  
  // Question status tracking
  let questionStatus = new Array(questions.length).fill('not-answered'); // 'answered', 'not-answered', 'review'
  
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
  
     // Mark question for review
  function markForReview(questionIndex) {
    questionStatus[questionIndex] = 'review';
    updateStatusDisplay();
  }
  window.markForReview = markForReview;

    // // Create question block
    const div = document.createElement("div");
    div.className = "question-block";
    div.innerHTML = `
      <p>${i + 1}. ${q.question}</p>
      <div class="question-actions" style="margin: 10px 0; display: flex;">
        <button type="button" onclick="markForReview(${i})" class="review-btn" style="
          background: #ffc107; border: none; padding: 15px 10px; border-radius: 30px; 
          cursor: pointer; font-size: 12px; margin-right: 10px;">
          Mark for Review
        </button>
        <button type="button" onclick="clearQuestion(${i})" class="clear-btn" style="
          background: #6c757d; color: white; border: none; padding: 15px 10px; 
          border-radius: 30px; cursor: pointer; font-size: 12px;">
          Clear Response/Unmark Review
        </button>
      </div>
    `;
  
    // Add options
    q.options.forEach((opt, j) => {
      const letter = String.fromCharCode(65 + j); // A, B, C, D
      const value = String.fromCharCode(97 + j);  // a, b, c, d
      const id = `q${i}_${value}`;
  
      div.innerHTML += `
        <label class="option-label" for="${id}">
          <input type="${isMulti ? "checkbox" : "radio"}"
                 name="q${i}${isMulti ? "[]" : ""}"
                 value="${value}" id="${id}"
                 onchange="updateQuestionStatus(${i})">
          <span class="option-letter">${letter}.</span> ${opt}
        </label>
      `;
    });

    
  
  // Initialize question grid
//   function initializeQuestionGrid() {
//     const grid = document.getElementById("question-grid");
//     questions.forEach((_, i) => {
//       const questionBox = document.createElement("div");
//       questionBox.id = `q-status-${i}`;
//       questionBox.textContent = i + 1;
//       questionBox.style = `
//         width: 35px;
//         height: 35px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         border: 2px solid #dee2e6;
//         border-radius: 5px;
//         font-weight: bold;
//         cursor: pointer;
//         background: #fff;
//         color: #6c757d;
//       `;
//       questionBox.onclick = () => scrollToQuestion(i);
//       grid.appendChild(questionBox);
//     });
//     updateStatusDisplay();
//   }
  
function initializeQuestionGrid(setIndex = 0) {
    const grid = document.getElementById("question-grid");
    grid.innerHTML = ""; // Clear previous grid
  
    const start = setIndex * 30;     // Starting index of the set
    const end = start + 30;          // End index (exclusive)
  
    for (let i = start; i < end && i < questions.length; i++) {
      const questionBox = document.createElement("div");
      questionBox.id = `q-status-${i}`;
      questionBox.textContent = i - start + 1; // Show 1 to 30
      questionBox.style = `
        width: 35px;
        height: 35px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid #dee2e6;
        border-radius: 5px;
        font-weight: bold;
        cursor: pointer;
        background: #fff;
        color: #6c757d;
        
      `;
      questionBox.onclick = () => scrollToQuestion(i);
      grid.appendChild(questionBox);
    }
  
    updateStatusDisplay();
  }
  // Update question status when answered
  function updateQuestionStatus(questionIndex) {
    setTimeout(() => { // Small delay to ensure DOM is updated
      const form = document.getElementById("quiz-form");
      const formData = new FormData(form);
      const question = questions[questionIndex];
      
      let hasAnswer = false;
      if (Array.isArray(question.answer)) {
        // Multiple choice question
        hasAnswer = formData.getAll(`q${questionIndex}[]`).length > 0;
      } else {
        // Single choice question
        hasAnswer = formData.get(`q${questionIndex}`) !== null;
      }
      
      // Only update to 'answered' if not already marked for review
      if (questionStatus[questionIndex] !== 'review') {
        questionStatus[questionIndex] = hasAnswer ? 'answered' : 'not-answered';
      }
      
      updateStatusDisplay();
    }, 10);
  }
  window.updateQuestionStatus = updateQuestionStatus;
//   // Mark question for review
//   function markForReview(questionIndex) {
//     questionStatus[questionIndex] = 'review';
//     updateStatusDisplay();
//   }
  
  // Clear question response
  function clearQuestion(questionIndex) {
    const question = questions[questionIndex];
    
    if (Array.isArray(question.answer)) {
      // Clear checkboxes
      const checkboxes = document.querySelectorAll(`input[name="q${questionIndex}[]"]`);
      checkboxes.forEach(cb => cb.checked = false);
    } else {
      // Clear radio buttons
      const radios = document.querySelectorAll(`input[name="q${questionIndex}"]`);
      radios.forEach(radio => radio.checked = false);
    }
    
    questionStatus[questionIndex] = 'not-answered';
    updateStatusDisplay();
  }
  
  window.clearQuestion = clearQuestion;
  // Update status display
  function updateStatusDisplay() {
    const answeredCount = questionStatus.filter(s => s === 'answered').length;
    const reviewCount = questionStatus.filter(s => s === 'review').length;
    const notAnsweredCount = questions.length - answeredCount - reviewCount;
    
    document.getElementById('answered-count').textContent = answeredCount;
    document.getElementById('not-answered-count').textContent = notAnsweredCount;
    document.getElementById('review-count').textContent = reviewCount;
    
    // Update question grid colors
    questions.forEach((_, i) => {
      const box = document.getElementById(`q-status-${i}`);
      const status = questionStatus[i];
      
      switch(status) {
        case 'answered':
          box.style.background = '#28a745';
          box.style.color = 'white';
          box.style.borderColor = '#28a745';
          break;
        case 'review':
          box.style.background = '#ffc107';
          box.style.color = '#212529';
          box.style.borderColor = '#ffc107';
          break;
        default: // not-answered
          box.style.background = '#fff';
          box.style.color = '#6c757d';
          box.style.borderColor = '#dee2e6';
      }
    });
  }
  
  // Scroll to specific question
  function scrollToQuestion(questionIndex) {
    const questionBlocks = document.querySelectorAll('.question-block');
    if (questionBlocks[questionIndex]) {
      questionBlocks[questionIndex].scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }
  }
  
  // Initialize the question grid
  initializeQuestionGrid();
  
    container.appendChild(div);
  });
  
//   // Timer functionality
//   let timeLeft = 60 * 60; // 60 minutes in seconds
//   let visibilityTimer = null;
  
//   const countdown = setInterval(() => {
//     const minutes = Math.floor(timeLeft / 60);
//     const seconds = timeLeft % 60;
//     timerElement.textContent = `⏳ ${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
//     timeLeft--;
  
//     if (timeLeft < 0) {
//       clearInterval(countdown);
//       timerElement.textContent = "⏰ Time's up! Auto-submitting...";
//       autoSubmit();
//     }
//   }, 1000);
  
  // Form submission handler
  document.getElementById("quiz-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    clearInterval(countdown);
    clearTimeout(visibilityTimer);
    
    const formData = new FormData(this);
    const answers = questions.map((q, i) => {
      if (Array.isArray(q.answer)) {
        // For multiple choice questions, get all selected values
        const selectedValues = formData.getAll(`q${i}[]`);
        return selectedValues.length > 0 ? selectedValues : [];
      } else {
        // For single choice questions, get the selected value or empty string
        return formData.get(`q${i}`) || "";
      }
    });
  
    try {
      const res = await fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...student, answers }),
      });
  
      const data = await res.json();
      //alert(`Quiz submitted! You scored: ${data.score}/${data.totalMarks || questions.length}`);
      alert(`Quiz submitted successfully`);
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
    const answers = questions.map((q, i) => {
      if (Array.isArray(q.answer)) {
        // For multiple choice questions, get all selected values
        const selectedValues = formData.getAll(`q${i}[]`);
        return selectedValues.length > 0 ? selectedValues : [];
      } else {
        // For single choice questions, get the selected value or empty string
        return formData.get(`q${i}`) || "";
      }
    });
  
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
      timerElement.textContent = "⚠️ You switched tabs! Return within 3 seconds or quiz will auto-submit.";
      visibilityTimer = setTimeout(() => {
        clearInterval(countdown);
        timerElement.textContent = "🚫 Quiz auto-submitted due to tab switch.";
        autoSubmit();
      }, 3000);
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