import jsPDF from "jspdf";

export default function ExportReport() {

  const exportPDF = () => {

    const tasks =
      JSON.parse(
        localStorage.getItem("tasks")
      ) || [];

    const doc =
      new jsPDF();

    doc.text(
      "Aircraft Maintenance Report",
      20,
      20
    );

    tasks.forEach(
      (task,index) => {

      doc.text(
        `${index+1}. ${task.title}`,
        20,
        40 + index * 10
      );

    });

    doc.save(
      "MaintenanceReport.pdf"
    );
  };

  return (
    <div className="content">

      <h1>
        Export Reports
      </h1>

      <button
        onClick={exportPDF}
      >
        Export PDF
      </button>

    </div>
  );
}