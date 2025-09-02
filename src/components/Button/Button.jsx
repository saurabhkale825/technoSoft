import React from 'react'
import "./Button.css";

const Button = ({title , className , onClick}) => {
  return (
    <button className={`btn ${className}`} onClick={onClick}>{title}</button>
  )
}

export default Button