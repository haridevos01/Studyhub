import { Link } from "react-router-dom";

export default function CourseCard(course){
    return(

        <Link to={`/courses/${CourseCard.id}`}
        className="p-4 border rounded bg-white dark:bg-gray-800 hover:shadow block">
        <h2 className="text-lg font-semibold">{course.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-300" >{course.lesson} lessons</p>
        <p className="mt-2 text-sm">{course.description}</p>
        </Link>
    )
}