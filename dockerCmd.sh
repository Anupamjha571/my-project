#!/bin/sh
env=$1
echo "before"
echo $env
if [ $env == "DEV" ]
 then 
    cp .env.development.sample .env.production
     echo "here"
else
   cp .env.production.sample .env.production
     echo "here2"
fi