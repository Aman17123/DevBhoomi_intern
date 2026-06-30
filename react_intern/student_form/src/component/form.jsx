import { Users, UserRound, BookOpen, Search } from "lucide-react";
import { useState, useEffect } from "react";

const StudentForm = () => {
  // Load saved students from localStorage
  //! useState(() => { ..this is lazy initilization})
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    city: "",
    gender: "",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  // Sync students with localStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Update form input values
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); //this fun

    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.phone === "" ||
      formData.course === "" ||
      formData.city === "" ||
      formData.gender === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      city: formData.city,
      course: formData.course,
      gender: formData.gender,
    };

    setStudents([...students, newStudent]); //add new student to the students array

    setFormData({
      //reset form after submission
      name: "",
      email: "",
      phone: "",
      course: "",
      city: "",
      gender: "",
    });
  };

  // Delete selected student
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?",
    );
    if (!confirmed) return;
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  // Count male students
  const maleStudents = students.filter(
    (student) => student.gender === "Male",
  ).length;

  // Count female students
  const femaleStudents = students.filter(
    (student) => student.gender === "Female",
  ).length;

  // Count unique courses
  const totalCourses = new Set(students.map((student) => student.course)).size;

  const filteredStudents = students.filter((student) => {
    const nameMatch = student.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const courseMatch =
      selectedCourse === "" || student.course === selectedCourse;
    return nameMatch && courseMatch;
  });
  return (
    <div className="flex gap-6 p-6 w-full flex-col">
      <div className="flex justify-center josefin-sans gap-8 h-[20%] font-bold w-full flex-wrap">
        {/* Total Students */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-5 w-full sm:w-[45%] lg:w-[23%]">
          <div className="p-4 rounded-xl bg-indigo-100 text-indigo-600">
            <Users className="size-15" />
          </div>

          <div>
            <p className="text-gray-700 text-xl font-medium">Total Students</p>
            <h2 className="text-3xl font-bold text-gray-900">
              {students.length}
            </h2>
          </div>
        </div>

        {/* Male Students */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-5 w-full sm:w-[45%] lg:w-[23%]">
          <div className="p-4 rounded-xl bg-green-100 text-green-600">
            <UserRound className="size-15" />
          </div>

          <div>
            <p className="text-gray-700 text-xl font-medium">Male Students</p>
            <h2 className="text-3xl font-bold text-gray-900">{maleStudents}</h2>
          </div>
        </div>

        {/* Female Students */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-5 w-full sm:w-[45%] lg:w-[23%]">
          <div className="p-4 rounded-xl bg-pink-100 text-pink-600">
            <UserRound className="size-15" />
          </div>

          <div>
            <p className="text-gray-700 font-medium text-xl">Female Students</p>
            <h2 className="text-3xl font-bold text-gray-900">
              {femaleStudents}
            </h2>
          </div>
        </div>

        {/* Courses */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-5 w-full sm:w-[45%] lg:w-[23%]">
          <div className="p-4 rounded-xl bg-sky-100 text-sky-600">
            <BookOpen className="size-15" />
          </div>

          <div>
            <p className="text-gray-700 font-medium text-xl">Courses</p>
            <h2 className="text-3xl font-bold text-gray-900">{totalCourses}</h2>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="bg-white rounded-2xl shadow-md p-6 w-full">
        <h2 className="text-2xl font-bold josefin-sans text-gray-900 mb-6">
          Add New Student
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap gap-6 josefin-sans"
        >
          <div className="w-full md:w-[48%] lg:w-[31%]">
            <label className="block text-gray-700 font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Full Name"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
            />
          </div>

          <div className="w-full md:w-[48%] lg:w-[31%]">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Your Email"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
            />
          </div>

          <div className="w-full md:w-[48%] lg:w-[31%]">
            <label className="block text-gray-700 font-medium mb-2">
              Phone Number
            </label>
            <input
              type="number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
            />
          </div>

          <div className="w-full md:w-[48%] lg:w-[31%]">
            <label className="block text-gray-700 font-medium mb-2">
              Courses
            </label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none text-gray-500"
            >
              <option value="">Select Course</option>
              <option value="B.Tech">B.Tech</option>
              <option value="BBA">BBA</option>
              <option value="BCA">BCA</option>
              <option value="Mcom">Mcom</option>
            </select>
          </div>

          <div className="w-full md:w-[48%] lg:w-[31%]">
            <label className="block text-gray-700 font-medium mb-2">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter City Name"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
            />
          </div>

          <div className="w-full md:w-[48%] lg:w-[31%]">
            <label className="block text-gray-700 font-medium mb-2">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none text-gray-500"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="w-full md:w-[48%] lg:w-[31%] flex items-end">
            <button
              type="submit"
              className="bg-indigo-500 josefin-sans flex flex-row gap-2 cursor-pointer text-white px-6 py-3 rounded-lg font-semibold"
            >
              <UserRound className="size-6" />
              Add student
            </button>
          </div>
        </form>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl shadow-md p-6 w-full flex gap-10 flex-wrap">
        <div className="flex items-center w-full lg:w-[65%] border border-gray-200 gap-3 rounded-lg px-4 py-3 outline-none">
          <Search className="size-8 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full outline-none"
          />
        </div>

        <div className="w-full md:w-[48%] lg:w-[31%]">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full border outline-none border-gray-200 rounded-lg px-4 py-3 text-gray-500"
          >
            <option value="">All Courses</option>
            <option value="B.Tech">B.Tech</option>
            <option value="BBA">BBA</option>
            <option value="BCA">BCA</option>
            <option value="Mcom">Mcom</option>
          </select>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-2xl shadow-md p-6 w-full overflow-x-auto">
        <h2 className="text-2xl font-bold josefin-sans text-gray-900 mb-6">
          Student List
        </h2>

        {filteredStudents.length === 0 ? (
          <p className="text-gray-500"> No Students found </p>
        ) : (
          <table className="w-full text-left text-gray-600 border-collapse">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="py-4 px-3">#</th>
                <th className="py-4 px-3">Name</th>
                <th className="py-4 px-3">Email</th>
                <th className="py-4 px-3">Phone</th>
                <th className="py-4 px-3">Course</th>
                <th className="py-4 px-3">City</th>
                <th className="py-4 px-3">Gender</th>
                <th className="py-4 px-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.id} className="border-b text-gray-600">
                  <td className="py-4 px-3">{index + 1}</td>
                  <td className="py-4 px-3">{student.name}</td>
                  <td className="py-4 px-3">{student.email}</td>
                  <td className="py-4 px-3">{student.phone}</td>
                  <td className="py-4 px-3">{student.course}</td>
                  <td className="py-4 px-3">{student.city}</td>
                  <td className="py-4 px-3">{student.gender}</td>
                  <td className="py-4 px-3">
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default StudentForm;
