// import { useState } from "react";
// import { View, Text, TouchableOpacity } from "react-native";

// const phones = [
//   { id: "1", name: "【entity-Redmi¦canonical_name=Redmi】 Note 13", price: 52000 },
//   { id: "2", name: "iPhone 13", price: 185000 },
//   { id: "3", name: "【entity-Samsung¦canonical_name=Samsung】 A54", price: 95000 },
// ];

// export default function App() {
//   const [selected, setSelected] = useState<any>(null);

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 25, fontWeight: "bold" }}>
//         Phone List
//       </Text>

//       {phones.map((item) => (
//         <TouchableOpacity
//           key={item.id}
//           onPress={() => setSelected(item)}
//           style={{
//             backgroundColor: selected?.id === item.id ? "green" : "lightblue",
//             padding: 15,
//             marginTop: 10
//           }}
//         >
//           <Text>{item.name}</Text>
//           <Text>Rs. {item.price}</Text>
//         </TouchableOpacity>
//       ))}

//       {/* DETAILS IN SAME FILE */}
//       {selected && (
//         <View style={{ backgroundColor: "orange", padding: 15, marginTop: 20 }}>
//           <Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>
//             Details
//           </Text>
//           <Text style={{ color: "white", fontSize: 18 }}>
//             Selected: {selected.name}
//           </Text>
//           <Text style={{ color: "white", fontSize: 18 }}>
//             Price: Rs. {selected.price}
//           </Text>

//           <TouchableOpacity
//             onPress={() => setSelected(null)}
//             style={{ backgroundColor: "white", padding: 10, marginTop: 10 }}
//           >
//             <Text style={{ textAlign: "center" }}>Back</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// }
import React, { useState } from 'react';
import { View, Text, TextInput ,Button} from 'react-native';

export default function App(){
const [counter ,setcounter]=useState(0);
  return(
    <View>
      <Text>Counter </Text>
  <Button title='Increse' onPress={() => setcounter(counter + 1)}/>
  <Button title='Decrese' onPress={()=> setcounter(counter-1)}></Button>
  <Button title='Restart' onPress={()=> setcounter(0)}></Button>
  <Text> Count:{counter}</Text>
    </View>
  )}