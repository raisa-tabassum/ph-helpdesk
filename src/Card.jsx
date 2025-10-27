const Card = ({ issue, data, setData }) => {
  console.log(issue.ticketId);

  const handleClick = () => {
    console.log("Card Clicked");
    const currentData = data.find((elem) => elem.ticketId == issue.ticketId);
  
    if (currentData.status == "Pending") {
      currentData.status = "Submitted";
    } else if (currentData.status == "Submitted") {
      currentData.status = "Reviewed";
    }
    const restData = data.filter((elem) => elem.ticketId != issue.ticketId);
  
    console.log({ currentData, restData });
    setData([currentData, ...restData]);
  };
  return (
    <div
      onClick={handleClick}
      className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4"
    >
      <div>
        <img
          src={issue.userImg}
          title={issue.requestedBy}
          alt="{issue.requestedBy}"
          className="h-[80px] w-[80px] rounded-full"
        />
        <div className="flex justify-between my-2">
          <h2 className="font-bold text-[26px]">{issue.requestedBy}</h2>
          <span
            className={`font-semibold py-1 px-2 shadow rounded mr-2
                    ${
                      issue.priority == "High"
                        ? "text-red-500 bg-red-100"
                        : issue.priority == "Medium"
                        ? "text-yellow-500 bg-yellow-100"
                        : "text-green-500 bg-green-100"
                    }
                    `}
          >
            {issue.priority}
          </span>
          <span
            className={`font-semibold py-1 px-2 shadow rounded mr-2
                  ${
                    issue.status == "Pending"
                      ? "text-red-500 bg-red-100"
                      : issue.status == "Submitted"
                      ? "text-yellow-500 bg-yellow-100"
                      : "text-green-500 bg-green-100"
                  }
                  `}
          >
            {issue.status}
          </span>
        </div>
        <p className="text-[17px] text-slate-700">{issue.description}</p>
      </div>
      <h2>{issue.description}</h2>
    </div>
  );
};

export default Card;
