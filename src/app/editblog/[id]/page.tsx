import  EditBLog  from "./editblog";

const EditPage   = ({ params }: { params: { id: string }}) => {

  const { id } = params;

  return <EditBLog id={id} />

}
export default EditPage