import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function Button({ children, to, href, variant = "primary", icon = "arrow", className = "" }) {
  const classes = `btn btn--${variant} ${className}`;
  if (to) return <Link className={classes} to={to}>{children}{icon && <Icon name={icon} size={17} />}</Link>;
  if (href) return <a className={classes} href={href}>{children}{icon && <Icon name={icon} size={17} />}</a>;
  return <button className={classes}>{children}{icon && <Icon name={icon} size={17} />}</button>;
}