function mockData() {
    return new Promise((resolve) => {
        resolve({
            books: [
                {id : 1, title: "Name of the Wind"},
                {id : 2, title: "The Wise Man's Fear"},
                {id : 3, title: "Kafka on the Shore"},
                {id : 4, title: "The Master and the Margarita"}
            ]
        })
    })
}
export default mockData;    

