import { use, useState } from "react";
import CountBox from "./components/CountBox";
import Toggles_Btn from "./Toggles_Btn";
import Card from "./Card";

const IssuesManagement = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);

  const filteredData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);
  console.log(toggleStatus, filteredData);
  // console.log({toggleStatus, data})
  return (
    <div>
      {/* Box */}

      <CountBox data={data} />

      {/* Toogle Buttons*/}
      <Toggles_Btn
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      />

      {/* Cards */}
      {filteredData.length == 0 ? (
        <h2 className="font-bold text-[35px] mb-9 text-purple-500 text-shadow-2xs">No Data</h2>
      ) : (
        <div className="grid grid-cols-3 gap-[12px] mb-6">
          {filteredData.map((issue, index) => {
            // console.log(issue);
            return (
              <Card
                key={index}
                issue={issue}
                data={data}
                setData={setData}
              ></Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default IssuesManagement;
