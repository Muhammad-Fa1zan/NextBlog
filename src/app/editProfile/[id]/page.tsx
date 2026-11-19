

import React from 'react'
import EditProfile from './EditProfile';


const EditProfilepage = async ({ params }: { params: { id: string } }) => {

    const { id } = await params;
    return <EditProfile id={id} />


}

export default EditProfilepage
