import PropsTypes from "prop-types";
/**
 * A React functional component that renders its children.
 *
 * @param {object} props - The props object.
 * @param {React.ReactNode} props.children - The child elements to be rendered within the component.
 */

export const Children = (props) => {
  return (
    <div>
        {props.children}
    </div>
  )
};

Children.propsTypes = {
  children: PropsTypes.array
}
