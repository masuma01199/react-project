import Container from "./Container";

const CountBox = ({ data }) => {
  const pendingData = data.filter((elements) => elements.status == "Pending");
  const submitData = data.filter((elements) => elements.status == "Submitted");
  const reviewData = data.filter((elements) => elements.status == "Reviewed");
  return (
    <Container>
      <div className="grid grid-cols-3 gap-[20px] my-[50px]">
        <div className="rounded-md p-7 text-white h-[250px] bg-gray-600 flex flex-col items-center justify-center">
          <h2 className="font-bold text-[35px]">Pending</h2>
          <p className="font-semibold text-[26px]">{pendingData.length}</p>
        </div>
        <div className="rounded-md p-7 text-white h-[250px] bg-purple-500 flex flex-col items-center justify-center">
          {" "}
          <h2 className="font-bold text-[35px]">Submitted</h2>
          <p className="font-semibold text-[26px]">{submitData.length}</p>
        </div>
        <div className="rounded-md p-7 text-white h-[250px] bg-teal-500 flex flex-col items-center justify-center">
          {" "}
          <h2 className="font-bold text-[35px]">Reviewed</h2>
          <p className="font-semibold text-[26px]">{reviewData.length}</p>
        </div>
      </div>
    </Container>
  );
};

export default CountBox;
