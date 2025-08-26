import '../App.css'

export default function Gallery() {
    return (
        <div className="page gallery">
            <h2>Kyiv photos</h2>
            {[
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO4tHUgUzBeqPEFvv9BMdfFcxVF2ZtF6hKeQ&s",
                "https://content.r9cdn.net/rimg/dimg/27/bb/1e63bfbb-city-15139-1645cdf896a.jpg?width=1366&height=768&xhint=2663&yhint=911&crop=true",
                "https://digital.ihg.com/is/image/ihg/intercontinental-kyiv-5927192439-2x1",
                "https://i0.wp.com/www.lesclefsdor.org/wp-content/uploads/2018/11/city-www.pixabay.com_.jpeg?fit=1920%2C992&ssl=1",
                "https://t3.ftcdn.net/jpg/01/66/92/86/360_F_166928681_YviaQeCpp6o1wnOBTNHVWamIKvJJ2cPR.jpg",
                "https://img.freepik.com/premium-photo/aerial-night-view-kyiv-city-center-kiev-st-michael-s-golden-domed-monastery-cathedral-with-illumination_548832-786.jpg",
            ].map((url, i) => (
                <img key={i} src={url} alt={`gallery-${i}`} className="gallery-img" />
            ))}
        </div>
    )
}