import { Dropdown, DropdownItem } from 'flowbite-react'
import React from 'react'

export default function DropDownMenu({deletFn ,editFn}) {
  
  return (
    <Dropdown inline >
    <DropdownItem onClick={editFn}>  
        Edit
    </DropdownItem>
    <DropdownItem onClick={deletFn}>
        Delete
    </DropdownItem>
  </Dropdown>
  )
}
