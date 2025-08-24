var express = require("express"); //using express for creating API/ web service
//var fileuploader=require("express-fileupload");

var mysql = require("mysql");
var path = require("path");

var app = express();
var fileuploader = require("express-fileupload");



app.listen(2002, function () {
    console.log("server started....");
});
//=====================connect with db====================
var dbConfig = {
    host: "127.0.0.1",
    user: "root",
    password: "",  //password:""
    database: "sharktank",
    dateStrings: true
}

var dbRef = mysql.createConnection(dbConfig);
dbRef.connect(function (err) {
    if (err == null)
        console.log("Connected Successfully......");
    else
        console.log(err);
});
//====================open home pge==============
app.use(express.static("public")); //express.static("public") :- is a middleware
app.use(express.urlencoded({ extended: true }));
app.use(fileuploader());
app.get("/", function (req, resp) {
    var path = process.cwd() + "/Public/Home-page.html";
    resp.sendFile(path);
});
//===================================================

app.get("/", function (req, resp) {
    var path = process.cwd() + "/Public/dashadmin.html";
    resp.sendFile(path);
})

//================signup process======================
app.get("/signup-db", function (req, resp) {
    var E = req.query.kemail;
    var p = req.query.kpass;
    var ut = req.query.usert;

    dbRef.query("insert into users(email,password,utype,dos,status) value(?,?,?,current_date(),?)", [E, p, ut, 1], function (err) {
        if (err) {
            resp.send("Already a usear");
        }
        else {
            resp.send("success....");
        }
    })
})
//====================================================================
app.get("/db-login", function (req, resp) {
    var semail = req.query.email;
    var spwd = req.query.pwd;
    dbRef.query("select * from users where email=? and password=?", [semail, spwd], function (err, result) {
        if (err != null)
            resp.send(err.toString());

        else if (result.length == 1) {
            if (result[0].status == 1) {
                //resp.send(result[0].utype);
                if (result[0].utype == "Shark")
                    resp.send("Shark logined");
                else if (result[0].utype == "Pitcher")
                    resp.send("Pitcher logined");
                // resp.send("login ID");
            }
            else if (result[0].status == 0) {
                resp.send("yor are bocked");
            }
        }
        else
            resp.send("Invalid (plz check email or password)");
    })
});



//===========================================================================

app.post("/profile-save", function (req, resp) {
    console.log(req.body);
    var email = req.body.Email;
    var name = req.body.Name;
    var contact = req.body.Contact;
    var address = req.body.Address;
    var city = req.body.City;
    var category = req.body.state;
    var companysite = req.body.Company;
    var estd = req.body.Estd;
    var productdetail = req.body.Details;
    var revenue = req.body.Revenue;
    var gmargin = req.body.Gmargin;
    var idproof = req.body.proofList;
    var proofpic = email + "-" + req.files.id.name;
    var info = req.body.info;

    var des = path.join(__dirname, "public", "uploads", proofpic);
    req.files.id.mv(des, function (err) {
        if (err)
            console.log(err);
        else
            console.log(req.files.id.name + "uploaded");
    })

    var data = [email, name, contact, address, city, category, companysite, estd, productdetail, revenue, gmargin, idproof, proofpic, info];
    dbRef.query("insert into pprofile values(?,?,?,?,?,?,?,?,?,?,?,?,?,?)", data, function (err) {
        if (err)
            resp.send(err);
        else
            resp.send("Data Saved");
    });
});
//==================================================

app.post("/profile-edit", function (req, resp) {
    console.log(req.body);

    var email = req.body.Email;
    var name = req.body.Name;
    var contact = req.body.Contact;
    var address = req.body.Address;
    var city = req.body.City;
    var category = req.body.state;
    var companysite = req.body.Company;
    var estd = req.body.Estd;
    var productdetail = req.body.Details;
    var revenue = req.body.Revenue;
    var gmargin = req.body.Gmargin;
    var idproof = req.body.proofList;
    // var proofpic = req.body.id;
    var info = req.body.info;

    var fileName;
    if (req.files != null) {
        fileName = email + "-" + req.files.id.name;
        // var des=process.cwd()+"/pubic/uploads/"+fileName;
        var des = path.join(__dirname, "public", "uploads", fileName);
        req.files.id.mv(des, function (err) {
            if (err)
                console.log(err.toString());
            else
                console.log("File Uploaded");
        })
    }
    else
        fileName = req.body.hdnn;

    var dataAry = [name, contact, address, city, category, companysite, estd, productdetail, revenue, gmargin, idproof, fileName, info, email];
    dbRef.query("update profilepitcher set name=?,contact=?,address=?,city=?,category=?,companysite=?,estd=?,productdetail=?,revenue=?,gmargin=?,id=?,proofpic=?,info=? where email=?", dataAry, function (err, result) {
        if (err)
            resp.send(err);

        if (result.affectedRows == 1)
            resp.send("Data Updated");
        else
            resp.send("Invalid Details");
    })
});
//==================================================

app.get("/search", function (req, resp) {
    var data = [req.query.email];

    dbRef.query("select * from profilepitcher where email=?", data, function (err, table) {
        if (err != null)
            resp.send(err.message);
        else
            resp.send(table);
    })
})
//========================================
app.post("/shark-save", function (req, resp) {
    console.log(req.body);
    var email = req.body.Email;
    var name = req.body.Fname;
    var lname = req.body.Lname;
    var dob = req.body.Dob;
    var address = req.body.Address;
    var contact = req.body.Contactn;
    var city = req.body.City;
    var fields = req.body.Fields;
    var company = req.body.Company;
    var investment = req.body.Investment;
    var incompany = req.body.Incompanies;
    var ppic = email + "-" + req.files.id.name;
    var info = req.body.Info;

    var des = path.join(__dirname, "public", "uploads", ppic);
    req.files.id.mv(des, function (err) {
        if (err)
            console.log(err);
        else
            console.log(req.files.id.name + "uploaded");
    })
    var data = [email, name, lname, dob, address, contact, city, fields, company, investment, incompany, ppic, info];
    dbRef.query("insert into profileshark values(?,?,?,?,?,?,?,?,?,?,?,?,?)", data, function (err) {
        if (err)
            resp.send(err);
        else
            resp.send("Data Saved");
    });
});
//======================================================================================

app.get("/search-shark", function (req, resp) {
    var data = [req.query.email];
    dbRef.query("select * from profileshark where email=?", data, function (err, table) {
        if (err != null)
            resp.send(err.message);
        else
            resp.send(table);
    })
});
//======================================================================================

app.post("/shark-edit",function(req,resp){
    console.log(req.body);

    var email=req.body.Email;
    var name = req.body.Fname;
    var lname = req.body.Lname;
    var dob = req.body.Dob;
    var address = req.body.Address;
    var contact = req.body.Contact;
    var city = req.body.City;
    var fields = req.body.Fields;
    var company = req.body.Company;
    var investment = req.body.Investment;
    var incompany = req.body.Incompanies;
    var info = req.body.Info;

    var fileName;
    if (req.files != null) {
        fileName = email + "-" + req.files.id.name;
        var des = path.join(__dirname, "public", "uploads", fileName);
        req.files.id.mv(des, function (err) {
            if (err)
                console.log(err.toString());
            else
                console.log("file Uploaded");
        })
    }
    else
        fileName = req.body.hdnn;

    var dataAry = [name, lname, dob, address, contact, city, fields, company, investment, incompany, fileName, info, email];
    dbRef.query("update profileshark set name=?,lname=?,dob=?,address=?,contact=?,city=?,fields=?,company=?,investmentno=?,incompanies=?,ppic=?,info=? where email=?", dataAry, function (err, result) {
        if (err)
            resp.send(err);

        if (result.affectedRows == 1)
            resp.send("Data Updated");

        else
            resp.send("Invalid Details");
    })
    
})
//======================================================================================

app.get("/show-all-users", function (req, resp) {
    dbRef.query("select * from users", function (err, table) {
        console.log(err);
        if (err)
            resp.send(err.sqlMessage);
        else
            resp.json(table);
    })
});
//=======================================================================================

app.get("/block-user", function (req, resp) {
    var data = [req.query.Email];
    dbRef.query("update users set status=0 where email=?", data, function (err, table) {
        if (err)
            resp.send(err.sqlMsg);
        else
            resp.json(table);
    })
});
//-------------------------------------------------

app.get("/activate-user", function (req, resp) {
    var data = [req.query.Email];
    dbRef.query("update users set status=1 where email=?", data, function (err, table) {
        if (err)
            resp.send(err.sqlMsg);
        else
            resp.json(table);
    })
});
//--------------------------------------------------------------------------------------------------

app.get("/show-all-Pitcher", function (req, resp) {
    dbRef.query("select * from pprofile ", function (err, table) {
        if (err)
            resp.send(err.sqlMessage);
        else
            resp.json(table);
    })
});
//==================================================

app.get("/show-all-Shark", function (req, resp) {
    dbRef.query("select * from profileshark", function (err, table) {
        if (err)
            resp.send(err.sqlMessage);
        else
            resp.json(table);
    })
});
//======================================================================

app.get("/fetch-all-cities", function (req, resp) {
    dbRef.query("select distinct city from profileshark", function (err, table) {
        if (err)
            resp.send(err.sqlMsg);
        else
            resp.send(table);
    })
})
//==================================================

app.get("/fetch-all-sharks", function (req, resp) {
    var data = [req.query.City, "%" + req.query.field + "%",req.query.noi];
    dbRef.query("select * from profileshark where city=? and fields like? and investmentno>=?", data, function (err, table) {
        if (err)
            resp.send(err.sqlMsg);
        else
            resp.send(table);
    });
});
