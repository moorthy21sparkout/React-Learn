import PropsTypes from "prop-types";
export const Student = (props) => {
  return (

    ///Props
    <div className="student">Student
    <table>
      <tbody>
        <tr>
            <th>Name</th>
            <td>{props.name}</td>
        </tr>
        <tr>
            <th>Age</th>
            <td>{props.age}</td>
        </tr>
        <tr>
            <th>IsMarried</th>
            <td>{props.isMarried? "Yse" : "No"}</td>
        </tr>
        </tbody>
    </table>
    
    </div>
  )
};

///Set  the type for props
Student.propsTypes = {
  name:PropsTypes.string,
  age: PropsTypes.Number,
  isMarried: PropsTypes.bool
};

//is user value not come set the default value  
Student.defaultProps = {
  name: "No Name",
  age: 0,
  isMarried: false
}