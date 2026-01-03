import PropsTypes from "prop-types";

export const ArrayMethod = (prpos) => {
    const {items} = prpos;
  return (
    <div>
        <h1>Array Method</h1>
        <ul>
            {items.map((item) => (
                <li key={item.id}>{item.name}</li>
            ))}
        </ul>
    </div>
  )
};

//Set the type for props
ArrayMethod.prototypes = {
    items: PropsTypes.arrayOf(
        PropsTypes.shape({
            id: PropsTypes.number.isRequired,
            name: PropsTypes.string
        })
    )}
