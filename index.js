
   

  const register = (name, roll, cls) => {

      const [n, r, c] = [name, roll, cls];

      const extra = ["Ali Khan", "Web Developer", 5000, 85, "Pass"];

      const [father, course, fees, marks, passed] = extra;

     
      let a = n;
      let b = r;
      [a, b] = [b, a];

     
      const skills = ["HTML", "CSS", "JS", "React"];
      const [s1, s2, ...others] = skills;

     

      console.log("Name:", n);
      console.log("Roll:", r);
      console.log("Class:", c);
      console.log("Father:", father);
      console.log("Course:", course);
      console.log("Fees:", fees);
      console.log("Marks:", marks);
      console.log("Passed:", passed); 

      console.log("Swap:", a, b);
      console.log("Skills:", s1, s2, others);
    };

    const cancel = () => {
      n.value = "";
      r.value = "";
      c.value = "";
      console.log("Form Cleared");
    };