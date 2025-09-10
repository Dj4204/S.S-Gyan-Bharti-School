const Booklist = () => {
  const books = {
    "Class 1": ["English - ABC Book", "Math - Numbers 1 to 100", "EVS - My World"],
    "Class 2": ["English - Easy Reading", "Math - Addition & Subtraction", "Hindi - Varnmala"],
    "Class 3": ["English - Grammar Book", "Math - Multiplication & Division", "Science - Living Things"],
    "Class 4": ["English Reader", "Math - Fractions & Decimals", "Science - Plants & Animals"],
    "Class 5": ["English Literature", "Math - Geometry", "Science - Human Body", "Social Science - History"],
    "Class 6": ["English - NCERT", "Math - NCERT", "Science - NCERT", "Social Science - NCERT"],
    "Class 7": ["English - NCERT", "Math - NCERT", "Science - NCERT", "Social Science - NCERT"],
    "Class 8": ["English - NCERT", "Math - NCERT", "Science - NCERT", "Social Science - NCERT"],
    "Class 9": ["English - Beehive", "Math - NCERT", "Science - NCERT", "Social Science - NCERT"],
    "Class 10": ["English - First Flight", "Math - NCERT", "Science - NCERT", "Social Science - NCERT"],
  };

  return (
    <div className="booklist-container">
      <h1>📚 Book List</h1>
      <p>Here is the class-wise booklist for students (Class 1 to 10):</p>

      {Object.entries(books).map(([cls, subjects]) => (
        <div key={cls} className="class-card">
          <h2>{cls}</h2>
          <ul>
            {subjects.map((book, index) => (
              <li key={index}>{book}</li>
            ))}
          </ul>
        </div>
      ))}

      <style>{`
        .booklist-container {
          padding: 40px;
          background: #002855;
          min-height: 100vh;
        }
        h1 {
          text-align: center;
          font-size: 32px;
          color: #facc15;
          margin-bottom: 20px;
        }
        p {
          text-align: center;
          margin-bottom: 30px;
          font-size: 18px;
          color: #fff;
        }
        .class-card {
          background: white;
          padding: 20px;
          margin: 15px auto;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          max-width: 600px;
        }
        .class-card h2 {
          color: #facc15;
          margin-bottom: 10px;
        }
        .class-card ul {
          margin: 0;
          padding-left: 20px;
        }
        .class-card li {
          font-size: 16px;
          margin: 6px 0;
        }
      `}</style>
    </div>
  );
};

export default Booklist;
