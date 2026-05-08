import { use, useState } from "react";
import Toggles_Btns from "./Toggles_Btns";
import CountBox from "./CountBox";
import Card from "./Card";
import Container from "./Container";
const IssuesManagement = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);
  const filteredData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);
  console.log(initialData);
  return (
    <div>
      <CountBox data={data}></CountBox>
      <Toggles_Btns
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      ></Toggles_Btns>
      <Container>
        <div className="grid grid-cols-3 gap-[12px] mb-6">
          {filteredData.length == 0 ? (
            <h2 className="text-green-800 font-bold text-2xl flex flex-col items-center text-center">
              No Data
            </h2>
          ) : (
            filteredData.map((issue, ind) => {
              // console.log(issue);
              return (
                <Card key={ind} issue={issue} data={data} setData={setData} />
              );
            })
          )}
        </div>
      </Container>
    </div>
  );
};

export default IssuesManagement;
