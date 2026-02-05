import ClassicTemplate from "./templates/ClassicTemplate";
import MinimalImageTemplate from "./templates/MinimalImageTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import WarmProfessionalTemplate from "./templates/WarmProfessionalTemplate";
import ModernProfessionalTemplate from "./templates/ModernProfessionalTemplate";

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {
  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />;
      case "minimal":
        return <MinimalTemplate data={data} accentColor={accentColor} />;
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />;
      case "warm-professional":
        return <WarmProfessionalTemplate data={data} accentColor={accentColor} />;
      case "modern-professional":
        return <ModernProfessionalTemplate data={data} accentColor={accentColor} />;
      case "classic":
        return <ClassicTemplate data={data} accentColor={accentColor} />;

      default:
        return <ClassicTemplate data={data} accentColor={accentColor} />;
    }
  };

  return (
    <div className="w-full bg-gray-100">
      <div
        id="resume-preview"
        className={
          "border border-gray-200 print:shadow-none print:border-none" + classes
        }
      >
        {renderTemplate()}
      </div>
      <style jsx="true">
        {`
          @page {
          size: letter;
          margin: 0
          }
          @media print {
          html, body {width: 8.5in;
          height: 11in;
          overflow: hidden;
          }
          body * {
          visibility: hidden;
          }
          #resume-preview, #resume-preview * {
          visibility: visible;
          }
          #resume-preview {
          position: adsolute;
          letft: 0;
          top: 0;
          width: 100%,
          height: auto;
          margin: 0;
          padding: 0,
          box-shadow: none !important;
          border: none !important
          }
          }
          `}
      </style>
    </div>
  );
};

export default ResumePreview;
