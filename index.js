const express = require('express')
const app = express ()


let port = 3100

app.listen(port, (req,res)=>{
    console.log('This is fucking working ');
    
})

const state = [
    {   State:'Lagos State',
        capital: 'Ikeja',
        population:'15 million',
        governor: 'Babajide Sanwo-Olu',
        motor: 'Centre of Excellence',
        Zipcode: 100001},
    {
        State:'Kano State' ,
        capital: 'Kano',
        population:'13.4 million',
        governor: 'Abba Kabir Yusuf',
        motor: 'Centre of Commerce',
        Zipcode: 700001},

    {
        State:'Rivers State' ,
        capital: 'Port Harcourt',
        population:'7.3 million',
        governor: 'Siminalayi Fubara',
        motor: 'Treasure Base of the Nation',
        Zipcode: 500001},                                    

    {
        State:'Kaduna State' ,
        capital: 'Kaduna',
        population:'8.2 million',
        governor: 'Uba Sani',
        motor: 'Centre of Learning',
        Zipcode: 800001}, 
    {
        State:'Oyo State' ,
        capital: 'Ibadan',
        population:'7.8 million',
        governor: 'Seyi Makinde',
        motor: 'Pace Setter State',
        Zipcode: 200001},
    {
        State:'Delta State' ,
        capita: ' Asaba',
        population:'5.6 million',
        governor: 'Sheriff Oborevwori',
        motor: 'The Big Heart',
        Zipcode: 320001},
    {
       State:'Edo State' ,
        capital: 'Benin City',
        population:'4.2 million',
        governor: 'Godwin Obaseki',
        motor: 'Heartbeat of the Nation',
         Zipcode: 300001},
    {
        State:'Anambra State' ,
        capital: 'Awka',
        population:'5.5 million',
        governor: 'Chukwuma Soludo',
        motor: 'Light of the Nation',
        Zipcode: 420001},
    {
        State:'Akwa Ibom State' ,
        capital: ' Uyo',
        population:'5.5 million',
        governor: 'Umo Eno',
        Zipcode: 520001},
    {
        State:'Borno State' ,
        capital: 'Maiduguri',
        population:'5.8 million',
        governor: 'Umo Eno',
        motor: 'Home of Peace',
        Zipcode: 600001},
    

]

app.get('/', (req,res)=>{
    res.send(state)
})