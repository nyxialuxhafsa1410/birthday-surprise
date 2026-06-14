from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")
@app.route("/page2")
def page2():
    return render_template("page2.html")
@app.route("/page3")
def page3():
    return render_template("page3.html")
@app.route("/page4")
def page4():
    return render_template("page4.html")

@app.route("/moment1")
def moment1():
    return render_template("moment1.html")

@app.route("/moment2")
def moment2():
    return render_template("moment2.html")

@app.route("/moment3")
def moment3():
    return render_template("moment3.html")
@app.route("/page5")
def page5():
    return render_template("page5.html")
@app.route("/page6")
def page6():
    return render_template("page6.html")
if __name__ == "__main__":
    app.run(debug=True)