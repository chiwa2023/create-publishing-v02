export default function getTableYear(): number {

    const jsonString: string | null = sessionStorage.getItem("tableYear");

    if (null === jsonString) {
        return 0;
    } else {
        return parseInt(jsonString);
    }

}