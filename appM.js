//default import
import multiply from "./mathOperations.js";
console.log(multiply(2, 3));

// named import 
import { add, subtract} from "./mathOperations.js";
console.log(add(2, 3));
console.log(subtract(4, 3)); 
