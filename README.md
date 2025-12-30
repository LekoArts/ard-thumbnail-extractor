# ard-thumbnail-extractor

The purpose of this project is to more easily extract thumbnails from encoded ARD urls. Inside the "ARD Mediathek" platform, images are not directly linked but are instead served via a dynamic image service that resizes and optimizes images on-the-fly based on URL parameters. This project provides a simple web application that allows users to input an ARD image URL and retrieve direct links to thumbnails of various sizes.

If you inspect the HTML of an ARD Mediathek page, you will find image URLs structured like this:

```
/img?imwidth=448&url=https%3A%2F%2Fapi.ardmediathek.de%2Fimage-service%2Fimages%2Furn%3Aard%3Aimage%3Ac5a62db197a52937%3Fw%3D%7Bwidth%7D%26ch%3Dfa52fad331addd91
```

Or like this:

```
https://www.ardmediathek.de/img?imwidth=1280&url=https%3A%2F%2Fapi.ardmediathek.de%2Fimage-service%2Fimages%2Furn%3Aard%3Aimage%3Ac5a62db197a52937%3Fw%3D%7Bwidth%7D%26ch%3Dfa52fad331addd91
```

The only interesting part is the decoded URL of the `api.ardmediathek.de` endpoint.