const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const Certificate = require("./models/Certificate");
const StudentRecord = require("./models/StudentRecord");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/certificateDB")
.then(() => {
console.log("MongoDB Connected");
})
.catch((err) => {
console.log(err);
});

app.get("/", (req, res) => {
res.send("Backend Server Running");
});

// Upload Certificate Route
app.post("/upload", async (req, res) => {

```
try {

    const certificate = new Certificate(req.body);

    await certificate.save();

    res.json({
        message: "Certificate Uploaded Successfully"
    });

} catch (error) {

    res.status(500).json({
        message: "Upload Failed"
    });

}
```

});

// Add Academic Record Route
app.post("/addRecord", async (req, res) => {

```
try {

    const record = new StudentRecord(req.body);

    await record.save();

    res.json({
        message: "Academic Record Added Successfully"
    });

} catch (error) {

    res.status(500).json({
        message: "Failed to Add Record"
    });

}
```

});

// Get Academic Record Route
app.post("/getRecord", async (req, res) => {

    try {

        const found = await StudentRecord.findOne({
            rollNumber: req.body.rollNumber
        });

        if (found) {

            res.json({
                success: true,
                data: found
            });

        } else {

            res.json({
                success: false,
                message: "Record Not Found"
            });

        }

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error Fetching Record"
        });

    }

});

// Verify Certificate Route
app.post("/verify", async (req, res) => {

```
try {

    const found = await Certificate.findOne({
        rollNumber: req.body.rollNumber
    });

    if (found) {

        res.json({
            success: true,
            data: found
        });

    } else {

        res.json({
            success: false,
            message: "Certificate Not Found"
        });

    }

} catch (error) {

    res.status(500).json({
        message: "Verification Failed"
    });

}
```

});

app.listen(5000, () => {
console.log("Server started on port 5000");
});
