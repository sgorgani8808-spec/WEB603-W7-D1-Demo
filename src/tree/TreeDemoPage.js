import React from "react";
import Tree from "./Tree";
import data from "./data";

function TreeDemoPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Tree Demo</h2>
      <Tree data={data} width={900} height={600} />
    </div>
  );
}

export default TreeDemoPage;