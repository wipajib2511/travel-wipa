import React from 'react'

const Component = (props) => {
  return (
    <>
    <p><strong>Title: {props.title}</strong></p>
    <p><strong>Duration: {props.duration}</strong></p>
    <p><strong>Price: {props.price}</strong></p>
    <p><strong>Image: {props.image}</strong></p>

    </>
  )
}

export default Component