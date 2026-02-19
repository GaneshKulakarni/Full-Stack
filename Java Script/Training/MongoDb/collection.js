/*
Collections Operations

1.Capped Collection

This a fixed -size collection(used for logs)

ex:
db.createcoollection("logs",{
capped:true,
size:100000,
max:100})
*/ 