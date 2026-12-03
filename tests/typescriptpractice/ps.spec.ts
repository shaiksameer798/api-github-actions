
import { test } from '@playwright/test';

 test('Sample test', async ({}) => {



    let a:number[]=[2, 5, 8, 12, 16, 23, 38, 56, 72, 91];


    let target:number=23;


    let left:number=0;
    let right:number=a.length-1;
       while(left<=right)

        {

      let mid=Math.floor(left+(right-left)/2);

      if(a[mid]===target)
      {

        console.log(`Target found at index ${mid}`);
        break;
      }
      else if(a[mid]>target)
      {

        right=mid-1;

      }
      else
      {
        left=mid+1;
      }



        }
 

 });