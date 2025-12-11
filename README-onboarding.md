## Meeting App Project

This app was initially ran and tested on ios simulator and real ios device

### To start the app on ios/android
**npm install**, then **run npm ios** or **npm run android** in Meetings folder

### App flow

On start of the app the **Login Screen** appears, if you don't have an account created click on **Sign Up** to create a new account.

After account creation you will be navigated to the Home Screen (Calendar Screen). There is a bottom tab menu with option to navigate between the Calendar and the Profile.

### Calendar flow
The **Calendar Screen** shows the calendar and with the arrows you can move back and forth to view the upcoming/previous months.

If you click on a specific date, you will be navigated to the **DayViewScreen**  where you can view all your events, add a new one, edit exiting ones or delete them.

If you add an event for a specific date and go back to the Calendar Screen you can view your event under that date.

### Profile Screen
The profile displays a dummy profile photo, the user's email (taken from storage) and a logout button.

### Auth flow
If you logout, you will be navigated to the Login screen, from there you can either enter your credentials and log back in again, or just click on the login button without entering credentials and you will login with Biometrics(FaceID for ios)


### Unit test coverage 
![alt text](image-6.png)


### App Screenshots
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-3.png)
![alt text](image-2.png)
![alt text](image-4.png)
![alt text](image-5.png)