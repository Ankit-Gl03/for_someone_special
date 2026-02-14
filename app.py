from flask import Flask, render_template, request, redirect, url_for, session

app = Flask(__name__)

# --- CONFIGURATION ---
# 1. SECRET KEY: Needed to securely sign the session cookie.
# Keep this secret in a real app, but for this it's fine.
app.secret_key = 'bubu_loves_dudu_forever_and_ever'

# 2. THE PASSWORD: Change this to whatever date/word you want!
# "1402" could be Feb 14th.
SECRET_CODE = "032025"

# --- ROUTES ---
@app.route('/', methods=['GET', 'POST'])
def login():
    # If they are already logged in, skip the login page
    # if session.get('logged_in'):
    #     return redirect(url_for('welcome'))

    error = None
    if request.method == 'POST':
        # Check if the entered code matches your secret
        user_input = request.form.get('passcode')
        
        if user_input == SECRET_CODE:
            # SUCCESS: Mark them as logged in
            session['logged_in'] = True
            return redirect(url_for('welcome'))
        else:
            # FAILURE: Show an error message
            error = "Wrong passcode! Hint: It's our Anniverdarry! 🐻"

    return render_template('login.html', error=error)


@app.route('/welcome')
def welcome():
    # SECURITY CHECK: If not logged in, kick them back to login
    if not session.get('logged_in'):
        return redirect(url_for('login'))
        
    return render_template('welcome.html')


@app.route('/proposal')
def proposal():
    # SECURITY CHECK: If not logged in, kick them back to login
    if not session.get('logged_in'):
        return redirect(url_for('login'))
        
    return render_template('index.html')
# --- GENSHIN ELEMENT ROUTES ---

@app.route('/anemo')
def anemo():
    return render_template('anemo.html')

@app.route('/geo')
def geo():
    return render_template('geo.html')

@app.route('/electro')
def electro():
    return render_template('electro.html')

@app.route('/dendro')
def dendro():
    return render_template('dendro.html')

@app.route('/hydro')
def hydro():
    return render_template('hydro.html')

@app.route('/pyro')
def pyro():
    return render_template('pyro.html')

@app.route('/cryo')
def cryo():
    return render_template('cryo.html')

@app.route('/memories')
def memories():
    return render_template('memories.html')


# --- RUN THE APP ---
if __name__ == '__main__':
    app.run(debug=True)

    # make a hamburger icon for the website which will feature an easter egg 
# when miauu clicks on the hamburger it will say are you hungy miauu and if she clicks yes
#then it will collapse the hamburger and showcase 3 options, momo, banarasi chaat, peehsa 
#whichever she clicks will then show a big picture of the food and an icon which will have bubu
#eating in the icon and it will say nom nom

#Also when miauu tries to click on the no button for more than 3 times the dudu picture will
#change to a sad dudu and if she tries to click for more than 10 times after this then 
#we will show a pro and cons section and the dudu image will change again

#we can create a landing page for the website which will featurre a bubu image which will move 
#its head and trace the cursor and say welcome to the valentine's day surprise for miauu
# and then it will show a button which will say click to start and when she clicks it will take her to the main page where the dudu image is and the yes no buttons are there


#we can add some music too - Sad song by we the kings
